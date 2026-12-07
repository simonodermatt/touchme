// Reine Audio-Analyse-Logik zur Erkennung interessanter One-Shot- und Phrase-Slices
import { findNearestZeroCrossing } from './wav-zip.js';

/**
 * Berechnet Frame-basierte Hüllkurven-Features (RMS, Peak, High-Frequency-Flux).
 */
export function computeEnvelope(monoSamples, sampleRate, hopMs = 10) {
  const len = monoSamples.length;
  const hopSize = Math.max(1, Math.round((hopMs / 1000) * sampleRate));
  const numFrames = Math.ceil(len / hopSize);

  const rms = new Float32Array(numFrames);
  const peak = new Float32Array(numFrames);
  const hfFlux = new Float32Array(numFrames);

  let prevSample = 0;
  for (let f = 0; f < numFrames; f += 1) {
    const start = f * hopSize;
    const end = Math.min(len, start + hopSize);
    const count = end - start;
    if (count <= 0) continue;

    let sumSq = 0;
    let maxAbs = 0;
    let hfSum = 0;

    for (let i = start; i < end; i += 1) {
      const s = monoSamples[i];
      const abs = Math.abs(s);
      sumSq += s * s;
      if (abs > maxAbs) maxAbs = abs;

      const diff = s - prevSample;
      hfSum += Math.abs(diff);
      prevSample = s;
    }

    rms[f] = Math.sqrt(sumSq / count);
    peak[f] = maxAbs;
    hfFlux[f] = hfSum / count;
  }

  return { rms, peak, hfFlux, hopSize, hopMs, numFrames };
}

/**
 * Modus 1: One-Shot / Drum-Hits
 * Erkennt Transienten/Onsets über Kurzzeit-Energie-Delta + High-Frequency-Flux
 * und bestimmt das automatische Ende beim Abklingen oder vor dem nächsten Onset.
 */
export function detectOneShotSlices(monoSamples, sampleRate, options = {}) {
  const {
    maxSlices = 8,
    sensitivity = 0.6, // 0.1 .. 1.0 (höher = empfindlicher)
    zeroCrossingSnap = true
  } = options;

  const len = monoSamples.length;
  if (len === 0) return [];

  const env = computeEnvelope(monoSamples, sampleRate, 8);
  const { rms, peak, hfFlux, hopSize, numFrames } = env;

  let globalMaxPeak = 0;
  for (let f = 0; f < numFrames; f += 1) {
    if (peak[f] > globalMaxPeak) globalMaxPeak = peak[f];
  }
  if (globalMaxPeak < 1e-5) return [];

  // Onset-Stärke pro Frame: positive Energie-Steigung + gewichteter HF-Flux
  const onsetScore = new Float32Array(numFrames);
  let maxOnset = 0;
  for (let f = 1; f < numFrames; f += 1) {
    const prevRms = (rms[f - 1] + (f >= 2 ? rms[f - 2] : rms[f - 1])) * 0.5;
    const rmsDelta = Math.max(0, rms[f] - prevRms * 1.15);
    const hfDelta = Math.max(0, hfFlux[f] - hfFlux[f - 1] * 1.1);
    const score = rmsDelta * 0.65 + hfDelta * 0.35;
    onsetScore[f] = score;
    if (score > maxOnset) maxOnset = score;
  }
  // Frame 0 prüfen, falls Signal direkt am Anfang startet
  if (rms[0] > globalMaxPeak * 0.15) {
    onsetScore[0] = Math.max(onsetScore[0], rms[0] * 0.7 + hfFlux[0] * 0.3);
    if (onsetScore[0] > maxOnset) maxOnset = onsetScore[0];
  }

  if (maxOnset < 1e-6) return [];

  // Schwellwert abhängig von Empfindlichkeit (sensitivity 1.0 -> niedrigerer Threshold)
  const clampedSens = Math.max(0.1, Math.min(1.0, sensitivity));
  const threshold = maxOnset * (0.42 - clampedSens * 0.32); // ca. 0.10 .. 0.39 * maxOnset
  const minPeakGapFrames = Math.max(4, Math.round((0.08 * sampleRate) / hopSize)); // min 80 ms Abstand

  // Lokale Maxima (Peaks) der Onset-Kurve sammeln
  const candidates = [];
  for (let f = 0; f < numFrames; f += 1) {
    const val = onsetScore[f];
    if (val < threshold || peak[f] < globalMaxPeak * 0.04) continue;
    const prev = f > 0 ? onsetScore[f - 1] : 0;
    const next = f + 1 < numFrames ? onsetScore[f + 1] : 0;
    if (val >= prev && val >= next) {
      if (candidates.length > 0 && f - candidates[candidates.length - 1].frame < minPeakGapFrames) {
        if (val > candidates[candidates.length - 1].onsetVal) {
          candidates[candidates.length - 1] = { frame: f, onsetVal: val };
        }
      } else {
        candidates.push({ frame: f, onsetVal: val });
      }
    }
  }

  // Fallback: falls kein Peak gefunden, lauteste Stelle nehmen
  if (candidates.length === 0) {
    let bestF = 0;
    for (let f = 1; f < numFrames; f += 1) {
      if (peak[f] > peak[bestF]) bestF = f;
    }
    candidates.push({ frame: bestF, onsetVal: peak[bestF] });
  }

  const preRollSamples = Math.round(0.005 * sampleRate); // 5 ms Pre-Roll für Attack
  const minDurSamples = Math.min(len, Math.round(0.06 * sampleRate)); // min 60 ms
  const maxDurSamples = Math.round(2.5 * sampleRate); // max 2.5 s für One-Shot
  const snapWindow = Math.round(0.008 * sampleRate);

  const slices = [];
  for (let idx = 0; idx < candidates.length; idx += 1) {
    const c = candidates[idx];
    const nextCandidateFrame = idx + 1 < candidates.length ? candidates[idx + 1].frame : numFrames;

    let startSample = Math.max(0, c.frame * hopSize - preRollSamples);
    if (zeroCrossingSnap) {
      startSample = findNearestZeroCrossing(monoSamples, startSample, snapWindow);
    }

    // Peak im Attack-Bereich (erste 60 ms) bestimmen
    const attackFrames = Math.min(numFrames, c.frame + Math.max(2, Math.round((0.06 * sampleRate) / hopSize)));
    let localPeak = 0;
    for (let f = c.frame; f < attackFrames; f += 1) {
      if (rms[f] > localPeak) localPeak = rms[f];
    }

    // Ende suchen: Abklingen unter 10% des lokalen Peaks oder kurz vor nächstem Onset
    const decayThreshold = Math.max(localPeak * 0.1, globalMaxPeak * 0.015);
    const maxEndFrame = Math.min(
      nextCandidateFrame,
      c.frame + Math.round(maxDurSamples / hopSize),
      numFrames
    );
    const minEndFrame = Math.min(maxEndFrame, c.frame + Math.round(minDurSamples / hopSize));

    let endFrame = maxEndFrame;
    let quietStreak = 0;
    for (let f = minEndFrame; f < maxEndFrame; f += 1) {
      if (rms[f] < decayThreshold) {
        quietStreak += 1;
        if (quietStreak >= 3) {
          endFrame = f;
          break;
        }
      } else {
        quietStreak = 0;
      }
    }

    let endSample = Math.min(len, Math.max(startSample + minDurSamples, endFrame * hopSize));
    if (idx + 1 < candidates.length) {
      const nextStart = Math.max(0, candidates[idx + 1].frame * hopSize - preRollSamples);
      if (endSample > nextStart) {
        endSample = Math.max(startSample + Math.round(0.03 * sampleRate), nextStart);
      }
    }
    if (zeroCrossingSnap) {
      endSample = findNearestZeroCrossing(monoSamples, endSample, snapWindow);
    }
    if (endSample <= startSample) continue;

    // Slice-Peak & Score berechnen
    let slicePeak = 0;
    for (let f = c.frame; f < Math.min(numFrames, endFrame); f += 1) {
      if (peak[f] > slicePeak) slicePeak = peak[f];
    }
    const rawScore = (c.onsetVal / maxOnset) * 0.7 + (slicePeak / globalMaxPeak) * 0.3;

    slices.push({
      startSample,
      endSample,
      startTime: startSample / sampleRate,
      endTime: endSample / sampleRate,
      duration: (endSample - startSample) / sampleRate,
      score: Math.round(rawScore * 100),
      peak: slicePeak,
      type: 'One-Shot'
    });
  }

  // Nach Score sortieren, Top N wählen, und für die Anzeige wieder chronologisch oder nach Score?
  // Top N nach Score auswählen, dann mit Rang versehen und chronologisch sortieren für intuitive Drum-Kit-Reihenfolge
  slices.sort((a, b) => b.score - a.score);
  const top = slices.slice(0, maxSlices);
  top.sort((a, b) => a.startSample - b.startSample);
  return top.map((s, i) => ({ ...s, id: i + 1 }));
}

/**
 * Modus 2: Phrase / Loop
 * Erkennt energiereiche, zusammenhängende Abschnitte (~1.5–8 s) über geglättete RMS-Energie & Dynamik.
 */
export function detectPhraseSlices(monoSamples, sampleRate, options = {}) {
  const {
    maxSlices = 6,
    sensitivity = 0.6,
    zeroCrossingSnap = true
  } = options;

  const len = monoSamples.length;
  if (len === 0) return [];

  const totalDuration = len / sampleRate;
  const env = computeEnvelope(monoSamples, sampleRate, 20);
  const { rms, peak, hopSize, numFrames } = env;

  let globalMaxRms = 0;
  let globalMaxPeak = 0;
  for (let f = 0; f < numFrames; f += 1) {
    if (rms[f] > globalMaxRms) globalMaxRms = rms[f];
    if (peak[f] > globalMaxPeak) globalMaxPeak = peak[f];
  }
  if (globalMaxPeak < 1e-5 || globalMaxRms < 1e-6) return [];

  // Geglättete RMS-Energie (Fenster ~200 ms -> ±5 Frames)
  const smoothRms = new Float32Array(numFrames);
  const radius = 5;
  for (let f = 0; f < numFrames; f += 1) {
    let sum = 0;
    let count = 0;
    for (let k = Math.max(0, f - radius); k <= Math.min(numFrames - 1, f + radius); k += 1) {
      sum += rms[k];
      count += 1;
    }
    smoothRms[f] = sum / count;
  }

  // Aktivitäts-Schwelle abhängig von Empfindlichkeit
  const clampedSens = Math.max(0.1, Math.min(1.0, sensitivity));
  const activeThreshold = globalMaxRms * (0.34 - clampedSens * 0.24); // ca. 0.10 .. 0.31 * maxRms

  // Zusammenhängende aktive Regionen finden
  const rawRegions = [];
  let inRegion = false;
  let regStart = 0;
  for (let f = 0; f < numFrames; f += 1) {
    if (smoothRms[f] >= activeThreshold) {
      if (!inRegion) {
        inRegion = true;
        regStart = f;
      }
    } else if (inRegion) {
      rawRegions.push({ startFrame: regStart, endFrame: f });
      inRegion = false;
    }
  }
  if (inRegion) {
    rawRegions.push({ startFrame: regStart, endFrame: numFrames });
  }

  if (rawRegions.length === 0) {
    return [{
      id: 1,
      startSample: 0,
      endSample: len,
      startTime: 0,
      endTime: totalDuration,
      duration: totalDuration,
      score: 100,
      peak: globalMaxPeak,
      type: 'Phrase'
    }];
  }

  // Kurze Pausen (< 300 ms) überbrücken / zusammenführen
  const maxGapFrames = Math.round((0.3 * sampleRate) / hopSize);
  const merged = [rawRegions[0]];
  for (let i = 1; i < rawRegions.length; i += 1) {
    const prev = merged[merged.length - 1];
    const curr = rawRegions[i];
    if (curr.startFrame - prev.endFrame <= maxGapFrames) {
      prev.endFrame = curr.endFrame;
    } else {
      merged.push(curr);
    }
  }

  // Lange Regionen (> 8 s) an lokalen Energie-Minima in 1.5–8 s Blöcke aufteilen
  const maxPhraseFrames = Math.round((8.0 * sampleRate) / hopSize);
  const minPhraseFrames = totalDuration < 1.8
    ? Math.round((0.35 * sampleRate) / hopSize)
    : Math.round((1.2 * sampleRate) / hopSize);

  const segments = [];
  for (const reg of merged) {
    const span = reg.endFrame - reg.startFrame;
    if (span <= maxPhraseFrames) {
      if (span >= minPhraseFrames) segments.push(reg);
      continue;
    }

    let cursor = reg.startFrame;
    while (cursor < reg.endFrame) {
      const remaining = reg.endFrame - cursor;
      if (remaining <= maxPhraseFrames) {
        if (remaining >= minPhraseFrames) {
          segments.push({ startFrame: cursor, endFrame: reg.endFrame });
        }
        break;
      }
      // Bestes lokales Minimum zwischen 3.5 s und 8.0 s suchen
      const searchStart = cursor + Math.round((3.5 * sampleRate) / hopSize);
      const searchEnd = Math.min(reg.endFrame, cursor + maxPhraseFrames);
      let splitAt = searchEnd;
      let minVal = Infinity;
      for (let f = searchStart; f < searchEnd; f += 1) {
        if (smoothRms[f] < minVal) {
          minVal = smoothRms[f];
          splitAt = f;
        }
      }
      segments.push({ startFrame: cursor, endFrame: splitAt });
      cursor = splitAt;
    }
  }

  const snapWindow = Math.round(0.01 * sampleRate);
  const slices = [];

  for (const seg of segments) {
    let sumRms = 0;
    let sumSqDiff = 0;
    let segPeak = 0;
    const count = seg.endFrame - seg.startFrame;
    if (count <= 0) continue;

    for (let f = seg.startFrame; f < seg.endFrame; f += 1) {
      sumRms += rms[f];
      if (peak[f] > segPeak) segPeak = peak[f];
    }
    const meanRms = sumRms / count;
    for (let f = seg.startFrame; f < seg.endFrame; f += 1) {
      const d = rms[f] - meanRms;
      sumSqDiff += d * d;
    }
    const stdRms = Math.sqrt(sumSqDiff / count);

    let startSample = Math.max(0, seg.startFrame * hopSize);
    let endSample = Math.min(len, seg.endFrame * hopSize);
    if (zeroCrossingSnap) {
      startSample = findNearestZeroCrossing(monoSamples, startSample, snapWindow);
      endSample = findNearestZeroCrossing(monoSamples, endSample, snapWindow);
    }
    if (endSample <= startSample) continue;

    const duration = (endSample - startSample) / sampleRate;
    const energyNorm = meanRms / globalMaxRms;
    const dynNorm = Math.min(1, (stdRms / (meanRms + 1e-6)) * 1.2);
    const durFit = duration >= 1.5 && duration <= 8.0 ? 1.0 : 0.75;
    const rawScore = (energyNorm * 0.6 + dynNorm * 0.25 + durFit * 0.15);

    slices.push({
      startSample,
      endSample,
      startTime: startSample / sampleRate,
      endTime: endSample / sampleRate,
      duration,
      score: Math.min(100, Math.round(rawScore * 100)),
      peak: segPeak,
      type: 'Phrase'
    });
  }

  slices.sort((a, b) => b.score - a.score);
  const top = slices.slice(0, maxSlices);
  top.sort((a, b) => a.startSample - b.startSample);
  return top.map((s, i) => ({ ...s, id: i + 1 }));
}

/**
 * Einheitlicher Einstiegspunkt für die Audio-Analyse.
 */
export function analyzeAudio(monoSamples, sampleRate, options = {}) {
  const mode = options.mode === 'phrase' ? 'phrase' : 'oneshot';
  if (mode === 'phrase') {
    return detectPhraseSlices(monoSamples, sampleRate, options);
  }
  return detectOneShotSlices(monoSamples, sampleRate, options);
}
