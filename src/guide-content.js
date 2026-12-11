// Vollständig mehrsprachiger Offline-Guide für Teenage Engineering EP-133 K.O. II + Playtronica TouchMe
// Reines, DOM-freies ES-Modul (100 % offline, in Node.js direkt testbar).

import { normalizeLanguageCode } from './i18n.js';

export const GUIDE_URLS = {
  epSampleTool: 'https://teenage.engineering/apps/ep-sample-tool',
  touchMeSettings: 'https://settings.playtronica.com/#/touchme'
};

export const GUIDE_CONTENT = {
  de: {
    title: 'Anleitung: EP-133 K.O. II + Playtronica TouchMe',
    shortNote:
      'Diese Anleitung bezieht sich auf den **Teenage Engineering EP-133 K.O. II** in Verbindung mit dem **Playtronica TouchMe** und dieser **TouchMe → EP-133 Web-App** (MIDI Bridge + Sample Slicer). Alle Tastenkombinationen entsprechen dem offiziellen Teenage-Engineering-Handbuch (inkl. OS 2.5+) und der Playtronica-Dokumentation.',
    overview: {
      title: 'Überblick: Dein Ziel-Setup',
      items: [
        '**1 eigenes Projekt** auf dem EP-133 (automatisch gespeichert, jederzeit wieder aufrufbar).',
        '**4 eigene Samples** (kurze & lange Wassergeräusche) verteilt auf die Gruppen **A, B, C und D**.',
        '**Jedes Sample in verschiedenen Tonhöhen** über alle 12 Pads und per **TouchMe** spielbar.',
        '**Organischer, weicher Klang** durch Hüllkurven (Envelope), Filter, Reverse und Reverb.'
      ]
    },
    sections: [
      {
        id: 'step-1',
        number: '01',
        title: 'Eigenes, leeres Projekt anlegen & speichern',
        blocks: [
          {
            type: 'p',
            text: 'Der EP-133 hat **9 Projekte** (`1`–`9`). Ab Werk sind die Projekte `1`–`5` Demos und **`6`–`9` leer**.'
          },
          {
            type: 'ol',
            items: [
              'Drücke `MAIN`, um auf den Startbildschirm zu kommen.',
              'Halte `MAIN` gedrückt: Das aktuell aktive Projekt blinkt über den Ziffern-Pads `1`–`9`.',
              'Halte währenddessen ein freies Zahlen-Pad (z. B. `6`) ca. **1 Sekunde lang gedrückt**, bis der EP-133 in das neue Projekt wechselt.',
              'Lass beide Tasten los — du bist jetzt in deinem eigenen Projekt.'
            ]
          },
          { type: 'h3', text: 'Wie wird gespeichert?' },
          {
            type: 'ul',
            items: [
              '**Automatisches Speichern:** Der EP-133 speichert **jede Änderung** (geladene Sounds, Lautstärken, Filter, Effekte, Patterns) **sofort automatisch** im Gerät. Es gibt keinen separaten „Save“-Knopf.',
              '**Zwischenstand als Szene sichern (`COMMIT`):** Wenn du später Patterns aufnimmst und eine gute Version einfrieren willst, drücke `SHIFT` + `MAIN`. Das kopiert deinen aktuellen Stand in die nächste Szene.',
              '**Sicherheits-Backup (empfohlen):** Verbinde den EP-133 per USB-C mit dem Browser, öffne das [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) (über `EP Tool ↗`) und erstelle unter **Backup / Restore** gelegentlich eine Sicherung auf deinem PC/Handy.'
            ]
          }
        ]
      },
      {
        id: 'step-2',
        number: '02',
        title: 'Die 4 Wasser-Samples optimal vorbereiten (Sample Slicer)',
        blocks: [
          {
            type: 'p',
            text: 'Bevor die Samples auf den EP-133 kommen, bereite sie in dieser App im Tab **02 Sample Slicer** vor:'
          },
          {
            type: 'table',
            headers: ['Gruppe', 'Empfohlener Sample-Typ', 'Länge', 'Empfohlene Slicer-Einstellungen'],
            rows: [
              [
                '**A**',
                'Kurzer, klarer **Wassertropfen / „Plop“**',
                '0,2 – 0,8 s',
                'Modus *One-Shot*, Fade-In `3 ms`, Fade-Out `25 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**B**',
                'Mittleres **Plätschern / Wellen-Spritzer**',
                '1,0 – 2,5 s',
                'Modus *Phrase*, Fade-In `20 ms`, Fade-Out `80 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**C**',
                'Langes, ruhiges **Bachrauschen / Fläche**',
                '3,0 – 8,0 s',
                'Modus *Phrase*, Fade-In `60 ms`, Fade-Out `200 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**D**',
                '**Spezial-Sound** (tiefes Blubbern, Unterwasser-Ton oder Glas-Klang)',
                '1,5 – 4,0 s',
                'Modus *Phrase*, Fade-In `30 ms`, Fade-Out `150 ms`, Norm. `-0.3 dB`, Mono'
              ]
            ]
          },
          {
            type: 'callout',
            label: 'Tipp',
            text: '**Mono** spart 50 % Speicher auf dem EP-133 und erlaubt ab OS 2.5 bis zu **40 Sekunden** pro Sample (Stereo: 20 s). Gerade für Wassergeräusche mit anschließendem Stereo-Reverb am EP-133 klingt Mono als Ausgangsmaterial sehr sauber und aufgeräumt.'
          }
        ]
      },
      {
        id: 'step-3',
        number: '03',
        title: 'Die 4 Samples auf Gruppe A, B, C und D laden',
        blocks: [
          { type: 'p', text: 'Du hast zwei Wege — nimm den, der für dich bequemer ist:' },
          { type: 'h3', text: 'Weg A: Direkt per USB-Audio Live-Send (ab EP-133 OS 2.5, ohne Datei-Download)' },
          {
            type: 'ol',
            items: [
              'Verbinde den EP-133 per **USB-C** mit Smartphone oder Laptop.',
              'Einmalig am EP-133 USB-Audio aktivieren: `SHIFT` + `ERASE` → `510` (`smp.usb.rec`) wählen (optional `511` `smp.usb.mon` zum Mithören).',
              'Am EP-133 `SAMPLE` drücken → so oft `+` drücken, bis im Display `USB` als Aufnahmequelle steht.',
              'Gruppe `A` drücken → in dieser App **„Auswahl per USB senden“** (3s stummer Countdown) antippen → während des Countdowns am EP-133 **Pad `1`** gedrückt halten, bis das Sample durchgelaufen ist.',
              {
                text: 'Dasselbe wiederholen für:',
                subitems: [
                  'Gruppe `B` → **Pad `1`** (Sample 2)',
                  'Gruppe `C` → **Pad `1`** (Sample 3)',
                  'Gruppe `D` → **Pad `1`** (Sample 4)'
                ]
              },
              'Mit `MAIN` den Sample-Modus wieder verlassen.'
            ]
          },
          { type: 'h3', text: 'Weg B: Über das Teenage Engineering EP Sample Tool (WAV-Dateien)' },
          {
            type: 'ol',
            items: [
              'Exportiere deine 4 Ausschnitte in dieser App als `.wav` (`46875 Hz`).',
              'Öffne über `EP Tool ↗` das offizielle [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) in Chrome und ziehe die 4 WAV-Dateien auf vier freie Slots (merke dir die 3-stelligen Slot-Nummern, z. B. `701`, `702`, `703`, `704`).',
              {
                text: 'Am EP-133 zuweisen:',
                subitems: [
                  'Gruppe `A` → `SOUND` drücken → **Pad `1`** antippen → `SOUND` gedrückt halten und auf den Ziffernpads `7` `0` `1` tippen → `ENTER`.',
                  'Dasselbe für Gruppe `B` (Pad `1` → `702`), `C` (Pad `1` → `703`) und `D` (Pad `1` → `704`).'
                ]
              },
              'Mit `MAIN` zurück auf den Startbildschirm.'
            ]
          }
        ]
      },
      {
        id: 'step-4',
        number: '04',
        title: 'Jedes Sample über alle Tasten in verschiedenen Tonhöhen spielen (KEYS)',
        blocks: [
          { type: 'p', text: 'Genau hier liegt der häufigste Stolperstein am EP-133:' },
          {
            type: 'ul',
            items: [
              '**Ohne `KEYS`-Modus (`MAIN`):** Jedes der 12 Pads spielt ein *anderes* Sample (Pad 1–12).',
              '**Mit `KEYS`-Modus (`KEYS`):** Das **eine** ausgewählte Sample wird automatisch in **verschiedenen Tonhöhen über alle 12 Pads** (und über alle 128 MIDI-Noten!) verteilt.'
            ]
          },
          { type: 'h3', text: 'So aktivierst du es' },
          {
            type: 'ol',
            items: [
              'Drücke `MAIN`.',
              'Drücke Gruppe `A` und tippe kurz auf **Pad `1`** (dein 1. Wasser-Sample).',
              'Drücke `KEYS` (die Taste leuchtet).',
              'Jetzt spielen alle 12 Pads dein Sample A in verschiedenen Tonhöhen!'
            ]
          },
          { type: 'h3', text: 'Tonleiter, Grundton & Oktave im KEYS-Modus einstellen' },
          {
            type: 'ul',
            items: [
              '`KEYS` gedrückt halten + `−` / `+`: Oktave tiefer / höher.',
              '`KEYS` gedrückt halten + `KNOB X` (orange): Grundton (Key) wählen.',
              '`KEYS` gedrückt halten + `KNOB Y` (grau): Tonleiter (Scale) wählen — z. B. Pentatonik oder Chromatisch (`12T`).'
            ]
          },
          { type: 'h3', text: 'Live zwischen A, B, C und D wechseln' },
          {
            type: 'p',
            text: 'Tippe einfach auf `A`, `B`, `C` oder `D` (und falls nötig kurz auf **Pad `1`**) — der EP-133 bleibt spielbereit für dein nächstes Wasser-Sample in allen Tonhöhen.'
          }
        ]
      },
      {
        id: 'step-5',
        number: '05',
        title: 'Ansteuerung mit dem Playtronica TouchMe (inkl. alle 4 Gruppen)',
        blocks: [
          { type: 'h3', text: 'Grund-Setup MIDI (einmalig)' },
          {
            type: 'ol',
            items: [
              '**Am EP-133:** `SHIFT` + `ERASE` (System-Menü) → MIDI-Kanal `110` (`mid.chn.all`, empfängt alle Kanäle) oder `111` (`mid.chn.ch.1`) wählen → mit `ENTER` bestätigen → `MAIN` drücken.',
              {
                text: '**In dieser App (Tab `01 MIDI Bridge`):**',
                subitems: [
                  '**INPUT:** `TouchMe`',
                  '**OUTPUT:** `EP-133`',
                  '**Ziel-Kanal:** `Original` (oder `Kanal 1`)',
                  '**Oktave:** Starte mit `−1` (wichtiger Tipp: Der TouchMe sendet ab Werk sehr hoch von `C3` bis `C6`, MIDI-Noten `48–84`. Mit `−1` in unserer Bridge landen die Töne deutlich voller und musikalischer auf dem EP-133!).'
                ]
              }
            ]
          },
          { type: 'h3', text: 'Spielweise 1 (Empfohlen): Ein Sound über alle Tonhöhen (KEYS AN)' },
          {
            type: 'ul',
            items: [
              'Am EP-133 ist `KEYS` eingeschaltet.',
              'Der **TouchMe** spielt das aktive Sample (z. B. Gruppe `A`, Pad `1`) fließend durch alle Tonhöhen — je stärker oder feuchter der Kontakt, desto höher der Ton.',
              'Mit einer Hand wechselst du am EP-133 per Druck auf `A`, `B`, `C` oder `D` zwischen deinen 4 Wasser-Sounds (kurze Tropfen ↔ langes Rauschen ↔ Blubbern).'
            ]
          },
          { type: 'h3', text: 'Spielweise 2 (Geheimtipp!): Alle 4 Gruppen ohne Umschalten (KEYS AUS)' },
          {
            type: 'p',
            text: 'Wenn **eine einzige TouchMe-Berührung je nach Stärke automatisch alle 4 Gruppen A, B, C und D ansprechen** soll, nutze diese offizielle MIDI-Zuordnung des EP-133 im normalen `MAIN`-Modus (`KEYS` AUS):'
          },
          {
            type: 'table',
            headers: ['MIDI-Noten', 'Ziel auf dem EP-133 (bei KEYS AUS)'],
            rows: [
              ['`36 – 47`', '**Gruppe A** (alle 12 Pads)'],
              ['`48 – 59`', '**Gruppe B** (alle 12 Pads)'],
              ['`60 – 71`', '**Gruppe C** (alle 12 Pads)'],
              ['`72 – 83`', '**Gruppe D** (alle 12 Pads)']
            ]
          },
          { type: 'p', text: '**So richtest du diesen Multi-Zonen-Trick ein:**' },
          {
            type: 'ol',
            items: [
              'Stelle in unserer **MIDI Bridge** die Oktave auf `−1` (dann deckt der TouchMe statt `48–84` den Bereich `36–72` ab, oder bei `0` den Bereich `48–84`).',
              'Lege in **Gruppe A** dein 1. Sample auf mehrere Pads (z. B. Pad 1–6) und stimme sie über `SOUND` → Pitch leicht unterschiedlich (z. B. `-4`, `-2`, `0`, `+2`, `+5`, `+7`).',
              'Mach dasselbe in **Gruppe B** (Sample 2), **Gruppe C** (Sample 3) und **Gruppe D** (Sample 4).',
              'Schalte `KEYS` AUS (`MAIN`-Modus).',
              '**Ergebnis:** Leichte Berührung spielt sanfte, tiefe Sounds aus **Gruppe A**, mittlere wandert in **Gruppe B** und **C**, starker Kontakt (oder Eintauchen ins Wasser!) löst die hellen Sounds in **Gruppe D** aus — **alle 4 Sounds reagieren ohne Umschalten!**'
            ]
          },
          {
            type: 'callout',
            label: 'Bonus-Idee (Live-Looping)',
            text: 'Du kannst im `KEYS`-Modus zuerst eine lange Wasser-Fläche aus **Gruppe C** als Loop aufnehmen (`RECORD` + `PLAY`), sie im Hintergrund laufen lassen und dann auf **Gruppe A** (Wassertropfen) umschalten, um mit dem **TouchMe** live Tropfen-Melodien darüberzuspielen!'
          }
        ]
      },
      {
        id: 'step-6',
        number: '06',
        title: '6 Sound-Design-Tricks für schöne Wassergeräusche',
        blocks: [
          {
            type: 'p',
            text: 'Rohe Wasseraufnahmen klingen oft etwas „rauschig“ oder abgehackt. Mit diesen 6 Handgriffen am EP-133 und TouchMe verwandeln sie sich in warme, magische Klangwelten:'
          },
          { type: 'h3', text: '1. Play-Mode passend zu kurzen vs. langen Samples (SHIFT + SOUND)' },
          { type: 'p', text: 'Wähle dein Pad → drücke `SHIFT` + `SOUND` → erste Seite `SND`:' },
          {
            type: 'ul',
            items: [
              '**Kurze Tropfen (Gruppe A):** `ONE` (One-Shot) → jeder angetippte Tropfen klingt komplett aus, auch bei ganz kurzer TouchMe-Berührung.',
              '**Lange Wasserflächen (Gruppe B / C / D):** `KEY` (Gate) oder `LEG` (Legato) → der Klang läuft nur solange du berührst, und bei `LEG` gleiten Tonhöhenwechsel weicher ineinander.'
            ]
          },
          { type: 'h3', text: '2. Weiche Hüllkurve gegen Klicks (SHIFT + SOUND → + bis ENV)' },
          { type: 'p', text: 'Das ist der **wichtigste Trick für organische Sounds**:' },
          {
            type: 'ul',
            items: [
              '`KNOB X` (Attack): Etwas nach rechts drehen → das Wasser blendet weich ein statt hart zu „knallen“.',
              '`KNOB Y` (Release): Deutlich nach rechts drehen → beim Loslassen am TouchMe schwingt das Wasser sanft aus, statt abrupt abzureißen!',
              '*Tipp:* `SHIFT` beim Drehen halten für extra feine Regelung.'
            ]
          },
          { type: 'h3', text: '3. Magische Rückwärts-Wellen (SHIFT + SOUND → + bis TIM, OS 2.5+)' },
          {
            type: 'ul',
            items: [
              'Auf der `TIM`-Seite mit `KNOB X` auf `REV` (Reverse) stellen.',
              'Rückwärts abgespielte Wassertropfen und Plätschern klingen wie träumerische, sphärische Ambient-Wellen! Probiere das besonders auf **Gruppe D**.'
            ]
          },
          { type: 'h3', text: '4. Raum & Tiefe mit Reverb, Delay oder Chorus (FX-Taste)' },
          {
            type: 'ol',
            items: [
              {
                text: 'Drücke `FX` → wähle mit `−` / `+` den Effekt `REVERB` (oder `DELAY` / `CHORUS`).',
                subitems: [
                  '`KNOB X` (Length): Mittel bis hoch (schafft einen weiten Höhlen-/Ozean-Raum).',
                  '`KNOB Y` (Color): Leicht nach links („dunkler“) drehen — das nimmt scharfes Zischen aus dem Wasser und macht den Hall samtig weich!'
                ]
              },
              '**FX-Anteil pro Gruppe regeln:** Drücke `A`, `B`, `C` oder `D`, halte `FADER` gedrückt und wähle das `FX`-Pad → schiebe den Fader hoch. *Beispiel:* Kurze Tropfen (A) viel Reverb/Delay, langes Bachrauschen (C) etwas weniger, damit es nicht matschig wird.'
            ]
          },
          { type: 'h3', text: '5. Scharfes Rauschen weichfiltern (Lowpass-Filter am Fader)' },
          {
            type: 'ul',
            items: [
              'Wasser enthält viele hohe Frequenzen („Zischen“). Wähle die Gruppe (z. B. **C**) → halte `FADER` gedrückt und tippe das `LPF`-Pad (Low-Pass-Filter).',
              'Ziehe den Fader etwas herunter: Das grelle Rauschen verwandelt sich in einen warmen **Unterwasser- / Ambient-Klang**. Wenn du den Fader beim Spielen langsam hochziehst, „taucht“ der Sound wunderschön auf!'
            ]
          },
          { type: 'h3', text: '6. TouchMe selbst „schöner“ einstellen' },
          {
            type: 'ul',
            items: [
              '**Pentatonische Tonleiter wählen:** Auf der Rückseite des TouchMe über die `SCALE`-Ringe auf **Pentatonik** stellen (5 harmonische Töne — egal wie man berührt, es klingt nie schief!).',
              {
                text: '**Feintuning im Browser** ([settings.playtronica.com/#/touchme](https://settings.playtronica.com/#/touchme) in Chrome):',
                subitems: [
                  '**Humanize einschalten:** Variiert die Lautstärke jeder Note leicht (statt starr immer 127) → klingt bei Tropfen und Wellen viel lebendiger!',
                  '**Custom Range eingrenzen:** Z. B. auf `C3` bis `C5` (2 Oktaven statt 3). Zu hohe Töne (`C6`) klingen bei Wasser-Samples oft zu dünn/spitz.',
                  '**Sensitivity anpassen:** Wenn du echtes Wasser (Schale mit Wasser + Krokodilklemme an ein TouchMe-Pad) als Sensor nutzt, leitet Wasser sehr gut — drehe die Empfindlichkeit bei Bedarf etwas herunter für sanfte Übergänge.'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'step-7',
        number: '07',
        title: 'Schnell-Spickzettel (wichtigste Tasten am EP-133 K.O. II)',
        blocks: [
          {
            type: 'table',
            headers: ['Aktion', 'Tastenkombination am EP-133'],
            rows: [
              ['Projekt wechseln (`1`–`9`, `6`–`9` leer)', '`MAIN` halten + Zahl `1`–`9` (ca. 1 Sek.)'],
              ['Aktuelle Szene sichern / duplizieren', '`SHIFT` + `MAIN` (*Commit*)'],
              ['Sound in verschiedenen Tonhöhen spielen', 'Gruppe `A` / `B` / `C` / `D` → Pad → `KEYS`'],
              ['Oktave im `KEYS`-Modus ändern', '`KEYS` halten + `−` / `+`'],
              ['Grundton / Tonleiter im `KEYS`-Modus', '`KEYS` halten + `KNOB X` / `KNOB Y`'],
              ['Play-Mode / Envelope / Reverse öffnen', 'Pad antippen → `SHIFT` + `SOUND` → `−` / `+`'],
              ['Feineinstellung an Drehreglern', '`SHIFT` halten + `KNOB X` / `KNOB Y`'],
              ['Effekt (Reverb / Delay / Chorus) wählen', '`FX` → `−` / `+`'],
              ['Fader auf Lautstärke / Filter / FX stellen', '`FADER` halten + Pad (`LVL`, `LPF`, `FX`, …)'],
              ['System-Menü (MIDI `110`, USB-Rec `510`, USB-Mon `511`)', '`SHIFT` + `ERASE` → Nummer eingeben → `ENTER`'],
              ['Zurück zum Hauptbildschirm', '`MAIN`']
            ]
          }
        ]
      }
    ]
  },

  en: {
    title: 'Guide: EP-133 K.O. II + Playtronica TouchMe',
    shortNote:
      'This guide covers the **Teenage Engineering EP-133 K.O. II** together with the **Playtronica TouchMe** and this **TouchMe → EP-133 Web App** (MIDI Bridge + Sample Slicer). All button combinations match the official Teenage Engineering manual (incl. OS 2.5+) and Playtronica documentation.',
    overview: {
      title: 'Overview: Your Target Setup',
      items: [
        '**1 dedicated project** on the EP-133 (auto-saved, instantly recallable).',
        '**4 custom samples** (short & long water sounds) spread across groups **A, B, C, and D**.',
        '**Every sample playable at different pitches** across all 12 pads and via **TouchMe**.',
        '**Organic, lush sound** using envelopes, low-pass filter, reverse, and reverb.'
      ]
    },
    sections: [
      {
        id: 'step-1',
        number: '01',
        title: 'Create & Save Your Own Empty Project',
        blocks: [
          {
            type: 'p',
            text: 'The EP-133 has **9 projects** (`1`–`9`). From the factory, projects `1`–`5` are demos and **`6`–`9` are empty**.'
          },
          {
            type: 'ol',
            items: [
              'Press `MAIN` to return to the home screen.',
              'Hold `MAIN`: the currently active project blinks on number pads `1`–`9`.',
              'While holding it, press and hold a free number pad (e.g. `6`) for about **1 second** until the EP-133 switches to the new project.',
              'Release both keys — you are now in your own project.'
            ]
          },
          { type: 'h3', text: 'How does saving work?' },
          {
            type: 'ul',
            items: [
              '**Auto-Save:** The EP-133 saves **every change** (loaded sounds, levels, filters, FX, patterns) **automatically and immediately** inside the unit. There is no separate “Save” button.',
              '**Save a snapshot as a scene (`COMMIT`):** When you record patterns and want to freeze a great version, press `SHIFT` + `MAIN`. This copies your current state to the next scene.',
              '**Safety backup (recommended):** Connect the EP-133 via USB-C to Chrome, open the [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) (via `EP Tool ↗`), and periodically save a backup under **Backup / Restore**.'
            ]
          }
        ]
      },
      {
        id: 'step-2',
        number: '02',
        title: 'Prepare the 4 Water Samples (Sample Slicer)',
        blocks: [
          {
            type: 'p',
            text: 'Before transferring the samples to the EP-133, prepare them in tab **02 Sample Slicer**:'
          },
          {
            type: 'table',
            headers: ['Group', 'Recommended Sample Type', 'Length', 'Recommended Slicer Settings'],
            rows: [
              [
                '**A**',
                'Short, crisp **water drop / “plop”**',
                '0.2 – 0.8 s',
                'Mode *One-Shot*, Fade-In `3 ms`, Fade-Out `25 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**B**',
                'Medium **splash / wave ripple**',
                '1.0 – 2.5 s',
                'Mode *Phrase*, Fade-In `20 ms`, Fade-Out `80 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**C**',
                'Long, calm **stream / water bed**',
                '3.0 – 8.0 s',
                'Mode *Phrase*, Fade-In `60 ms`, Fade-Out `200 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**D**',
                '**Special sound** (deep bubbling, underwater tone, or glass chime)',
                '1.5 – 4.0 s',
                'Mode *Phrase*, Fade-In `30 ms`, Fade-Out `150 ms`, Norm. `-0.3 dB`, Mono'
              ]
            ]
          },
          {
            type: 'callout',
            label: 'Tip',
            text: '**Mono** saves 50% memory on the EP-133 and allows up to **40 seconds** per sample on OS 2.5+ (Stereo: 20 s). For water sounds combined with the EP-133 stereo reverb, mono source samples sound super clean and focused.'
          }
        ]
      },
      {
        id: 'step-3',
        number: '03',
        title: 'Load the 4 Samples onto Groups A, B, C, and D',
        blocks: [
          { type: 'p', text: 'You have two methods — pick whichever is easiest for you:' },
          { type: 'h3', text: 'Method A: Direct USB-Audio Live-Send (EP-133 OS 2.5+, no file download)' },
          {
            type: 'ol',
            items: [
              'Connect the EP-133 via **USB-C** to your phone or laptop.',
              'Enable USB audio once on the EP-133: press `SHIFT` + `ERASE` → select `510` (`smp.usb.rec`) (optionally `511` `smp.usb.mon` to monitor).',
              'On the EP-133 press `SAMPLE` → press `+` until the display shows `USB` as input source.',
              'Press group `A` → tap **“Send Selection via USB”** in this app (3s silent countdown) → during the countdown, hold **Pad `1`** on the EP-133 until the sample finishes playing.',
              {
                text: 'Repeat the same for:',
                subitems: [
                  'Group `B` → **Pad `1`** (Sample 2)',
                  'Group `C` → **Pad `1`** (Sample 3)',
                  'Group `D` → **Pad `1`** (Sample 4)'
                ]
              },
              'Press `MAIN` to exit Sample mode.'
            ]
          },
          { type: 'h3', text: 'Method B: Via the Teenage Engineering EP Sample Tool (WAV files)' },
          {
            type: 'ol',
            items: [
              'Export your 4 slices in this app as `.wav` (`46875 Hz`).',
              'Open the official [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) in Chrome via `EP Tool ↗` and drag the 4 WAV files onto four empty slots (note the 3-digit slot numbers, e.g. `701`, `702`, `703`, `704`).',
              {
                text: 'Assign them on the EP-133:',
                subitems: [
                  'Group `A` → press `SOUND` → tap **Pad `1`** → hold `SOUND` and enter `7` `0` `1` on the number pads → press `ENTER`.',
                  'Repeat for Group `B` (Pad `1` → `702`), `C` (Pad `1` → `703`), and `D` (Pad `1` → `704`).'
                ]
              },
              'Press `MAIN` to return to the home screen.'
            ]
          }
        ]
      },
      {
        id: 'step-4',
        number: '04',
        title: 'Play Every Sample Across All Pads in Different Pitches (KEYS)',
        blocks: [
          { type: 'p', text: 'This is the most common stumbling block on the EP-133:' },
          {
            type: 'ul',
            items: [
              '**Without `KEYS` mode (`MAIN`):** Each of the 12 pads triggers a *different* sample (Pads 1–12).',
              '**With `KEYS` mode (`KEYS`):** The **one** selected sample is automatically pitched across **all 12 pads** (and all 128 MIDI notes!).'
            ]
          },
          { type: 'h3', text: 'How to enable it' },
          {
            type: 'ol',
            items: [
              'Press `MAIN`.',
              'Press group `A` and briefly tap **Pad `1`** (your 1st water sample).',
              'Press `KEYS` (the button lights up).',
              'Now all 12 pads play Sample A at different pitches!'
            ]
          },
          { type: 'h3', text: 'Adjust Scale, Root Key & Octave in KEYS Mode' },
          {
            type: 'ul',
            items: [
              'Hold `KEYS` + `−` / `+`: shift octave down / up.',
              'Hold `KEYS` + `KNOB X` (orange): choose root note (Key).',
              'Hold `KEYS` + `KNOB Y` (gray): choose scale — e.g. Pentatonic or Chromatic (`12T`).'
            ]
          },
          { type: 'h3', text: 'Switch Live Between A, B, C, and D' },
          {
            type: 'p',
            text: 'Simply tap `A`, `B`, `C`, or `D` (and briefly tap **Pad `1`** if needed) — the EP-133 stays ready to play your next water sample across all pitches.'
          }
        ]
      },
      {
        id: 'step-5',
        number: '05',
        title: 'Control with Playtronica TouchMe (incl. All 4 Groups)',
        blocks: [
          { type: 'h3', text: 'One-Time MIDI Setup' },
          {
            type: 'ol',
            items: [
              '**On the EP-133:** `SHIFT` + `ERASE` (System menu) → choose MIDI channel `110` (`mid.chn.all`, receives all channels) or `111` (`mid.chn.ch.1`) → confirm with `ENTER` → press `MAIN`.',
              {
                text: '**In this app (tab `01 MIDI Bridge`):**',
                subitems: [
                  '**INPUT:** `TouchMe`',
                  '**OUTPUT:** `EP-133`',
                  '**Target Channel:** `Original` (or `Channel 1`)',
                  '**Octave:** Start at `−1` (pro tip: TouchMe defaults to high notes `C3`–`C6`, MIDI `48–84`. Setting `−1` in our Bridge makes notes much fuller and more musical on the EP-133!).'
                ]
              }
            ]
          },
          { type: 'h3', text: 'Play Style 1 (Recommended): One Sound Across All Pitches (KEYS ON)' },
          {
            type: 'ul',
            items: [
              'Keep `KEYS` turned ON on the EP-133.',
              'The **TouchMe** plays the active sample (e.g. group `A`, Pad `1`) smoothly across pitches — firmer or wetter contact raises the pitch.',
              'With one hand, press `A`, `B`, `C`, or `D` on the EP-133 to switch between your 4 water textures live.'
            ]
          },
          { type: 'h3', text: 'Play Style 2 (Secret Trick!): Trigger All 4 Groups Without Switching (KEYS OFF)' },
          {
            type: 'p',
            text: 'If you want **a single TouchMe touch to automatically move across groups A, B, C, and D based on contact strength**, use this official EP-133 MIDI map in regular `MAIN` mode (`KEYS` OFF):'
          },
          {
            type: 'table',
            headers: ['MIDI Notes', 'EP-133 Target (with KEYS OFF)'],
            rows: [
              ['`36 – 47`', '**Group A** (all 12 pads)'],
              ['`48 – 59`', '**Group B** (all 12 pads)'],
              ['`60 – 71`', '**Group C** (all 12 pads)'],
              ['`72 – 83`', '**Group D** (all 12 pads)']
            ]
          },
          { type: 'p', text: '**How to set up this multi-zone trick:**' },
          {
            type: 'ol',
            items: [
              'Set Octave to `−1` in our **MIDI Bridge** (TouchMe then covers `36–72` instead of `48–84`, or use `0` for `48–84`).',
              'In **Group A**, place Sample 1 on several pads (e.g. Pads 1–6) and pitch them slightly differently via `SOUND` → Pitch (e.g. `-4`, `-2`, `0`, `+2`, `+5`, `+7`).',
              'Do the same in **Group B** (Sample 2), **Group C** (Sample 3), and **Group D** (Sample 4).',
              'Turn `KEYS` OFF (`MAIN` mode).',
              '**Result:** Light touch plays deep, gentle sounds in **Group A**, medium touch moves into **Group B** and **C**, strong contact (or dipping into water!) triggers bright sounds in **Group D** — **all 4 respond seamlessly without switching!**'
            ]
          },
          {
            type: 'callout',
            label: 'Bonus Idea (Live Looping)',
            text: 'In `KEYS` mode, first record a long water bed from **Group C** as a loop (`RECORD` + `PLAY`), let it flow in the background, then switch to **Group A** (water drops) to play live droplet melodies over it with the **TouchMe**!'
          }
        ]
      },
      {
        id: 'step-6',
        number: '06',
        title: '6 Sound-Design Tricks for Lush Water Textures',
        blocks: [
          {
            type: 'p',
            text: 'Raw water recordings can sound hiss-heavy or abrupt. With these 6 quick adjustments on the EP-133 and TouchMe, they transform into warm, magical soundscapes:'
          },
          { type: 'h3', text: '1. Match Play Mode to Short vs. Long Samples (SHIFT + SOUND)' },
          { type: 'p', text: 'Select your pad → press `SHIFT` + `SOUND` → first page `SND`:' },
          {
            type: 'ul',
            items: [
              '**Short drops (Group A):** `ONE` (One-Shot) → every triggered droplet rings out completely, even on a tiny TouchMe tap.',
              '**Long water beds (Group B / C / D):** `KEY` (Gate) or `LEG` (Legato) → sound plays only while you touch, and `LEG` glides smoothly between pitch changes.'
            ]
          },
          { type: 'h3', text: '2. Soft Envelope Against Clicks (SHIFT + SOUND → + to ENV)' },
          { type: 'p', text: 'The **#1 trick for organic sounds**:' },
          {
            type: 'ul',
            items: [
              '`KNOB X` (Attack): turn slightly clockwise → water fades in gently instead of clicking hard.',
              '`KNOB Y` (Release): turn well clockwise → when letting go of TouchMe, the water fades out smoothly instead of cutting off!',
              '*Tip:* hold `SHIFT` while turning for extra-fine control.'
            ]
          },
          { type: 'h3', text: '3. Dreamy Reverse Waves (SHIFT + SOUND → + to TIM, OS 2.5+)' },
          {
            type: 'ul',
            items: [
              'On the `TIM` page, turn `KNOB X` to `REV` (Reverse).',
              'Reversed water drops and splashes turn into dreamy, swelling ambient waves! Try this especially on **Group D**.'
            ]
          },
          { type: 'h3', text: '4. Space & Depth with Reverb, Delay, or Chorus (FX Button)' },
          {
            type: 'ol',
            items: [
              {
                text: 'Press `FX` → use `−` / `+` to select `REVERB` (or `DELAY` / `CHORUS`).',
                subitems: [
                  '`KNOB X` (Length): medium to high (creates a wide cave/ocean space).',
                  '`KNOB Y` (Color): turn slightly counter-clockwise (“darker”) — removes harsh hiss and makes the reverb velvety smooth!'
                ]
              },
              '**Adjust FX send per group:** Press `A`, `B`, `C`, or `D`, hold `FADER`, tap the `FX` pad → push the fader up. *Example:* lots of reverb/delay on short drops (A), less on long stream beds (C) to avoid mud.'
            ]
          },
          { type: 'h3', text: '5. Soften Harsh Hiss (Low-Pass Filter on Fader)' },
          {
            type: 'ul',
            items: [
              'Water contains lots of high-frequency hiss. Select a group (e.g. **C**) → hold `FADER` and tap the `LPF` pad (Low-Pass Filter).',
              'Pull the fader down slightly: bright hiss melts into a warm **underwater / ambient glow**. Slowly raising the fader while playing makes the sound “surface” beautifully!'
            ]
          },
          { type: 'h3', text: '6. Tune the TouchMe Itself' },
          {
            type: 'ul',
            items: [
              '**Pick a Pentatonic scale:** On the back of the TouchMe, set the `SCALE` rings to **Pentatonic** (5 harmonious notes — impossible to hit a clashing note!).',
              {
                text: '**Fine-tune in Chrome** ([settings.playtronica.com/#/touchme](https://settings.playtronica.com/#/touchme)):',
                subitems: [
                  '**Enable Humanize:** Gently varies note velocity (instead of a rigid 127) → makes droplets and waves feel alive!',
                  '**Narrow Custom Range:** E.g. `C3` to `C5` (2 octaves instead of 3). Very high notes (`C6`) often sound thin on water samples.',
                  '**Adjust Sensitivity:** When using real water (bowl of water + alligator clip on a TouchMe pad), water conducts strongly — lower sensitivity slightly if needed for smooth transitions.'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'step-7',
        number: '07',
        title: 'Quick Cheat Sheet (Essential EP-133 K.O. II Shortcuts)',
        blocks: [
          {
            type: 'table',
            headers: ['Action', 'EP-133 Key Combination'],
            rows: [
              ['Switch project (`1`–`9`, `6`–`9` empty)', 'Hold `MAIN` + number `1`–`9` (~1 sec)'],
              ['Save / duplicate current scene', '`SHIFT` + `MAIN` (*Commit*)'],
              ['Play sound across pitches', 'Group `A` / `B` / `C` / `D` → Pad → `KEYS`'],
              ['Change octave in `KEYS` mode', 'Hold `KEYS` + `−` / `+`'],
              ['Root key / scale in `KEYS` mode', 'Hold `KEYS` + `KNOB X` / `KNOB Y`'],
              ['Open Play Mode / Envelope / Reverse', 'Tap pad → `SHIFT` + `SOUND` → `−` / `+`'],
              ['Fine-tune knobs', 'Hold `SHIFT` + `KNOB X` / `KNOB Y`'],
              ['Select effect (Reverb / Delay / Chorus)', '`FX` → `−` / `+`'],
              ['Assign fader to Level / Filter / FX', 'Hold `FADER` + pad (`LVL`, `LPF`, `FX`, …)'],
              ['System menu (MIDI `110`, USB-Rec `510`, USB-Mon `511`)', '`SHIFT` + `ERASE` → enter number → `ENTER`'],
              ['Return to home screen', '`MAIN`']
            ]
          }
        ]
      }
    ]
  },

  fr: {
    title: 'Guide : EP-133 K.O. II + Playtronica TouchMe',
    shortNote:
      'Ce guide couvre le **Teenage Engineering EP-133 K.O. II** avec le **Playtronica TouchMe** et cette **app Web TouchMe → EP-133** (Pont MIDI + Sample Slicer). Tous les raccourcis correspondent au manuel officiel Teenage Engineering (OS 2.5+ inclus) et à la documentation Playtronica.',
    overview: {
      title: 'Aperçu : Votre configuration cible',
      items: [
        '**1 projet dédié** sur l’EP-133 (sauvegardé automatiquement, rappelable à tout moment).',
        '**4 samples personnalisés** (sons d’eau courts et longs) répartis sur les groupes **A, B, C et D**.',
        '**Chaque sample jouable sur toutes les hauteurs** via les 12 pads et le **TouchMe**.',
        '**Son organique et doux** grâce aux enveloppes, filtre passe-bas, Reverse et Reverb.'
      ]
    },
    sections: [
      {
        id: 'step-1',
        number: '01',
        title: 'Créer et sauvegarder votre projet vide',
        blocks: [
          {
            type: 'p',
            text: 'L’EP-133 possède **9 projets** (`1`–`9`). D’usine, `1`–`5` sont des démos et **`6`–`9` sont vides**.'
          },
          {
            type: 'ol',
            items: [
              'Appuyez sur `MAIN` pour revenir à l’écran principal.',
              'Maintenez `MAIN` : le projet actif clignote sur les pads `1`–`9`.',
              'Tout en maintenant, appuyez sur un pad libre (ex. `6`) pendant environ **1 seconde** jusqu’au changement de projet.',
              'Relâchez les deux touches — vous êtes dans votre propre projet.'
            ]
          },
          { type: 'h3', text: 'Comment fonctionne la sauvegarde ?' },
          {
            type: 'ul',
            items: [
              '**Sauvegarde automatique :** L’EP-133 enregistre **chaque modification** (sons, volumes, filtres, effets, patterns) **immédiatement et automatiquement**. Il n’y a pas de bouton « Save ».',
              '**Figer une scène (`COMMIT`) :** Pour sauvegarder une bonne version de vos patterns, appuyez sur `SHIFT` + `MAIN`. L’état actuel est copié dans la scène suivante.',
              '**Sauvegarde de sécurité (recommandé) :** Reliez l’EP-133 en USB-C à Chrome, ouvrez [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) (`EP Tool ↗`) et faites parfois une copie via **Backup / Restore**.'
            ]
          }
        ]
      },
      {
        id: 'step-2',
        number: '02',
        title: 'Préparer les 4 samples d’eau (Sample Slicer)',
        blocks: [
          {
            type: 'p',
            text: 'Avant de charger vos samples sur l’EP-133, préparez-les dans l’onglet **02 Sample Slicer** :'
          },
          {
            type: 'table',
            headers: ['Groupe', 'Type de sample conseillé', 'Durée', 'Réglages Slicer conseillés'],
            rows: [
              [
                '**A**',
                'Courte **goutte d’eau / « plop »** nette',
                '0,2 – 0,8 s',
                'Mode *One-Shot*, Fade-In `3 ms`, Fade-Out `25 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**B**',
                '**Clapotis / éclaboussure** moyenne',
                '1,0 – 2,5 s',
                'Mode *Phrase*, Fade-In `20 ms`, Fade-Out `80 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**C**',
                'Long **ruisseau / nappe d’eau** calme',
                '3,0 – 8,0 s',
                'Mode *Phrase*, Fade-In `60 ms`, Fade-Out `200 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**D**',
                '**Son spécial** (bulles graves, son sous-marin ou verre)',
                '1,5 – 4,0 s',
                'Mode *Phrase*, Fade-In `30 ms`, Fade-Out `150 ms`, Norm. `-0.3 dB`, Mono'
              ]
            ]
          },
          {
            type: 'callout',
            label: 'Astuce',
            text: 'Le **Mono** économise 50 % de mémoire sur l’EP-133 et autorise jusqu’à **40 secondes** par sample dès l’OS 2.5 (Stéréo : 20 s). Avec la réverbe stéréo de l’EP-133, une source mono reste très propre et précise.'
          }
        ]
      },
      {
        id: 'step-3',
        number: '03',
        title: 'Charger les 4 samples sur les groupes A, B, C et D',
        blocks: [
          { type: 'p', text: 'Deux méthodes s’offrent à vous — choisissez la plus pratique :' },
          { type: 'h3', text: 'Méthode A : Envoi direct USB-Audio Live-Send (EP-133 OS 2.5+, sans téléchargement)' },
          {
            type: 'ol',
            items: [
              'Reliez l’EP-133 en **USB-C** à votre smartphone ou ordinateur.',
              'Activez l’USB-Audio une fois sur l’EP-133 : `SHIFT` + `ERASE` → choisissez `510` (`smp.usb.rec`) (et `511` `smp.usb.mon` en option pour écouter).',
              'Appuyez sur `SAMPLE` → puis plusieurs fois sur `+` jusqu’à afficher `USB` comme source.',
              'Appuyez sur le groupe `A` → touchez **« Envoyer la sélection par USB »** (compte à rebours muet 3s) → maintenez le **Pad `1`** pendant le décompte jusqu’à la fin du sample.',
              {
                text: 'Répétez l’opération pour :',
                subitems: [
                  'Groupe `B` → **Pad `1`** (Sample 2)',
                  'Groupe `C` → **Pad `1`** (Sample 3)',
                  'Groupe `D` → **Pad `1`** (Sample 4)'
                ]
              },
              'Quittez le mode Sample avec `MAIN`.'
            ]
          },
          { type: 'h3', text: 'Méthode B : Via Teenage Engineering EP Sample Tool (fichiers WAV)' },
          {
            type: 'ol',
            items: [
              'Exportez vos 4 extraits en `.wav` (`46875 Hz`).',
              'Ouvrez l’outil officiel [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) dans Chrome via `EP Tool ↗` et glissez les 4 WAV sur quatre emplacements libres (notez leurs numéros, ex. `701`, `702`, `703`, `704`).',
              {
                text: 'Assignation sur l’EP-133 :',
                subitems: [
                  'Groupe `A` → `SOUND` → touchez **Pad `1`** → maintenez `SOUND` et tapez `7` `0` `1` → `ENTER`.',
                  'Répétez pour les groupes `B` (`702`), `C` (`703`) et `D` (`704`).'
                ]
              },
              'Appuyez sur `MAIN` pour revenir à l’écran principal.'
            ]
          }
        ]
      },
      {
        id: 'step-4',
        number: '04',
        title: 'Jouer chaque sample sur toutes les hauteurs (KEYS)',
        blocks: [
          { type: 'p', text: 'Voici le point qui piège le plus souvent sur l’EP-133 :' },
          {
            type: 'ul',
            items: [
              '**Sans le mode `KEYS` (`MAIN`) :** Chacun des 12 pads déclenche un sample *différent* (Pads 1–12).',
              '**Avec le mode `KEYS` (`KEYS`) :** Le **seul** sample sélectionné est réparti en **différentes hauteurs sur les 12 pads** (et les 128 notes MIDI !).'
            ]
          },
          { type: 'h3', text: 'Activation' },
          {
            type: 'ol',
            items: [
              'Appuyez sur `MAIN`.',
              'Appuyez sur le groupe `A` puis brièvement sur le **Pad `1`** (votre 1er son d’eau).',
              'Appuyez sur `KEYS` (le bouton s’allume).',
              'Les 12 pads jouent maintenant votre sample A à différentes hauteurs !'
            ]
          },
          { type: 'h3', text: 'Régler gamme, fondamentale et octave en mode KEYS' },
          {
            type: 'ul',
            items: [
              'Maintenir `KEYS` + `−` / `+` : descendre / monter d’une octave.',
              'Maintenir `KEYS` + `KNOB X` (orange) : choisir la note fondamentale (Key).',
              'Maintenir `KEYS` + `KNOB Y` (gris) : choisir la gamme (Scale) — ex. Pentatonique ou Chromatique (`12T`).'
            ]
          },
          { type: 'h3', text: 'Basculer en direct entre A, B, C et D' },
          {
            type: 'p',
            text: 'Appuyez simplement sur `A`, `B`, `C` ou `D` (et brièvement sur le **Pad `1`** si nécessaire) — l’EP-133 reste prêt à jouer votre son d’eau suivant sur toutes les hauteurs.'
          }
        ]
      },
      {
        id: 'step-5',
        number: '05',
        title: 'Contrôle avec Playtronica TouchMe (et les 4 groupes)',
        blocks: [
          { type: 'h3', text: 'Configuration MIDI de base (une seule fois)' },
          {
            type: 'ol',
            items: [
              '**Sur l’EP-133 :** `SHIFT` + `ERASE` (menu système) → sélectionnez le canal MIDI `110` (`mid.chn.all`, tous les canaux) ou `111` (`mid.chn.ch.1`) → validez avec `ENTER` → appuyez sur `MAIN`.',
              {
                text: '**Dans cette app (onglet `01 Pont MIDI`) :**',
                subitems: [
                  '**INPUT :** `TouchMe`',
                  '**OUTPUT :** `EP-133`',
                  '**Canal cible :** `Original` (ou `Canal 1`)',
                  '**Octave :** Commencez à `−1` (astuce clé : le TouchMe envoie par défaut des notes aiguës `C3`–`C6`, MIDI `48–84`. Avec `−1`, le son sur l’EP-133 est nettement plus riche et musical !).'
                ]
              }
            ]
          },
          { type: 'h3', text: 'Mode de jeu 1 (Conseillé) : Un son sur toutes les hauteurs (KEYS ON)' },
          {
            type: 'ul',
            items: [
              'Laissez `KEYS` activé sur l’EP-133.',
              'Le **TouchMe** joue le sample actif (ex. groupe `A`, Pad `1`) en continu sur toutes les hauteurs — plus le contact est fort ou humide, plus la note monte.',
              'D’une main, appuyez sur `A`, `B`, `C` ou `D` pour passer d’une texture d’eau à l’autre.'
            ]
          },
          { type: 'h3', text: 'Mode de jeu 2 (Astuce secrète !) : Les 4 groupes sans commuter (KEYS OFF)' },
          {
            type: 'p',
            text: 'Pour qu’**un seul toucher sur le TouchMe déclenche automatiquement les 4 groupes A, B, C et D selon l’intensité**, utilisez ce mapping MIDI officiel de l’EP-133 en mode `MAIN` (`KEYS` désactivé) :'
          },
          {
            type: 'table',
            headers: ['Notes MIDI', 'Cible sur l’EP-133 (KEYS OFF)'],
            rows: [
              ['`36 – 47`', '**Groupe A** (les 12 pads)'],
              ['`48 – 59`', '**Groupe B** (les 12 pads)'],
              ['`60 – 71`', '**Groupe C** (les 12 pads)'],
              ['`72 – 83`', '**Groupe D** (les 12 pads)']
            ]
          },
          { type: 'p', text: '**Mise en place de cette astuce multi-zones :**' },
          {
            type: 'ol',
            items: [
              'Réglez l’octave sur `−1` dans le **Pont MIDI** (le TouchMe couvre alors `36–72` au lieu de `48–84`, ou `0` pour `48–84`).',
              'Dans le **Groupe A**, placez votre 1er sample sur plusieurs pads (ex. 1–6) et accordez-les via `SOUND` → Pitch (ex. `-4`, `-2`, `0`, `+2`, `+5`, `+7`).',
              'Faites pareil dans les **Groupes B** (Sample 2), **C** (Sample 3) et **D** (Sample 4).',
              'Désactivez `KEYS` (mode `MAIN`).',
              '**Résultat :** Un effleurement joue les sons graves du **Groupe A**, un contact moyen passe dans **B** et **C**, un contact fort (ou plonger dans l’eau !) déclenche **D** — **les 4 réagissent sans rien toucher sur l’EP-133 !**'
            ]
          },
          {
            type: 'callout',
            label: 'Idée bonus (Live-Looping)',
            text: 'En mode `KEYS`, enregistrez d’abord une longue nappe d’eau du **Groupe C** en boucle (`RECORD` + `PLAY`), laissez-la tourner en fond, puis passez sur le **Groupe A** (gouttes) pour improviser des mélodies au **TouchMe** par-dessus !'
          }
        ]
      },
      {
        id: 'step-6',
        number: '06',
        title: '6 astuces Sound Design pour des sons d’eau magnifiques',
        blocks: [
          {
            type: 'p',
            text: 'Les enregistrements d’eau bruts paraissent parfois secs ou sifflants. Ces 6 réglages sur l’EP-133 et le TouchMe les transforment en paysages sonores doux et magiques :'
          },
          { type: 'h3', text: '1. Mode de lecture adapté aux sons courts vs longs (SHIFT + SOUND)' },
          { type: 'p', text: 'Sélectionnez votre pad → `SHIFT` + `SOUND` → première page `SND` :' },
          {
            type: 'ul',
            items: [
              '**Gouttes courtes (Groupe A) :** `ONE` (One-Shot) → chaque goutte résonne jusqu’au bout, même après un contact très bref.',
              '**Nappes longues (Groupes B / C / D) :** `KEY` (Gate) ou `LEG` (Legato) → le son joue tant que vous touchez, et `LEG` adoucit les transitions de hauteur.'
            ]
          },
          { type: 'h3', text: '2. Enveloppe douce anti-clics (SHIFT + SOUND → + jusqu’à ENV)' },
          { type: 'p', text: 'Le **réglage essentiel pour un rendu organique** :' },
          {
            type: 'ul',
            items: [
              '`KNOB X` (Attack) : tournez légèrement à droite → l’eau apparaît en douceur sans attaque brusque.',
              '`KNOB Y` (Release) : tournez nettement à droite → au relâchement du TouchMe, le son s’éteint progressivement au lieu de couper net !',
              '*Astuce :* maintenez `SHIFT` en tournant pour un réglage ultra-fin.'
            ]
          },
          { type: 'h3', text: '3. Vagues inversées magiques (SHIFT + SOUND → + jusqu’à TIM, OS 2.5+)' },
          {
            type: 'ul',
            items: [
              'Sur la page `TIM`, réglez `KNOB X` sur `REV` (Reverse).',
              'Les gouttes et clapotis lus à l’envers deviennent des vagues ambient oniriques — à essayer absolument sur le **Groupe D** !'
            ]
          },
          { type: 'h3', text: '4. Espace et profondeur avec Reverb, Delay ou Chorus (touche FX)' },
          {
            type: 'ol',
            items: [
              {
                text: 'Appuyez sur `FX` → choisissez `REVERB` (ou `DELAY` / `CHORUS`) avec `−` / `+`.',
                subitems: [
                  '`KNOB X` (Length) : moyen à élevé (crée un grand espace grotte/océan).',
                  '`KNOB Y` (Color) : légèrement à gauche (« plus sombre ») — adoucit les sifflements et rend la réverbe veloutée !'
                ]
              },
              '**Dosage FX par groupe :** Appuyez sur `A`, `B`, `C` ou `D`, maintenez `FADER` et sélectionnez le pad `FX` → montez le fader. *Exemple :* beaucoup de réverbe sur les gouttes (A), un peu moins sur le ruisseau (C).'
            ]
          },
          { type: 'h3', text: '5. Adoucir le souffle aigu (filtre passe-bas sur le Fader)' },
          {
            type: 'ul',
            items: [
              'L’eau contient beaucoup d’aigus. Choisissez un groupe (ex. **C**) → maintenez `FADER` et touchez le pad `LPF` (filtre passe-bas).',
              'Baissez un peu le fader : le souffle agressif se change en chaleur **sous-marine / ambient**. En le remontant lentement pendant le jeu, le son « refait surface » !'
            ]
          },
          { type: 'h3', text: '6. Optimiser le TouchMe lui-même' },
          {
            type: 'ul',
            items: [
              '**Choisir la gamme pentatonique :** Au dos du TouchMe, réglez les anneaux `SCALE` sur **Pentatonique** (5 notes harmonieuses — impossible de jouer faux !).',
              {
                text: '**Réglage fin dans Chrome** ([settings.playtronica.com/#/touchme](https://settings.playtronica.com/#/touchme)) :',
                subitems: [
                  '**Activer Humanize :** Varie légèrement la vélocité (au lieu d’un 127 fixe) → les gouttes et vagues deviennent beaucoup plus vivantes !',
                  '**Limiter Custom Range :** Ex. de `C3` à `C5` (2 octaves au lieu de 3), car `C6` sonne souvent trop fin sur l’eau.',
                  '**Ajuster Sensitivity :** Si vous utilisez de l’eau réelle (bol + pince crocodile) comme capteur, elle conduit très bien — baissez légèrement la sensibilité pour des nuances douces.'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'step-7',
        number: '07',
        title: 'Mémo rapide (raccourcis essentiels de l’EP-133 K.O. II)',
        blocks: [
          {
            type: 'table',
            headers: ['Action', 'Raccourci sur l’EP-133'],
            rows: [
              ['Changer de projet (`1`–`9`, `6`–`9` vides)', 'Maintenir `MAIN` + chiffre `1`–`9` (~1 s)'],
              ['Sauvegarder / dupliquer la scène actuelle', '`SHIFT` + `MAIN` (*Commit*)'],
              ['Jouer un son sur toutes les hauteurs', 'Groupe `A` / `B` / `C` / `D` → Pad → `KEYS`'],
              ['Changer d’octave en mode `KEYS`', 'Maintenir `KEYS` + `−` / `+`'],
              ['Fondamentale / gamme en mode `KEYS`', 'Maintenir `KEYS` + `KNOB X` / `KNOB Y`'],
              ['Ouvrir Play Mode / Enveloppe / Reverse', 'Toucher pad → `SHIFT` + `SOUND` → `−` / `+`'],
              ['Réglage fin des potentiomètres', 'Maintenir `SHIFT` + `KNOB X` / `KNOB Y`'],
              ['Choisir un effet (Reverb / Delay / Chorus)', '`FX` → `−` / `+`'],
              ['Assigner le fader (Volume / Filtre / FX)', 'Maintenir `FADER` + pad (`LVL`, `LPF`, `FX`, …)'],
              ['Menu système (MIDI `110`, USB-Rec `510`, USB-Mon `511`)', '`SHIFT` + `ERASE` → numéro → `ENTER`'],
              ['Retour à l’écran principal', '`MAIN`']
            ]
          }
        ]
      }
    ]
  },

  it: {
    title: 'Guida: EP-133 K.O. II + Playtronica TouchMe',
    shortNote:
      'Questa guida si riferisce al **Teenage Engineering EP-133 K.O. II** con il **Playtronica TouchMe** e questa **Web App TouchMe → EP-133** (Bridge MIDI + Sample Slicer). Tutte le combinazioni provengono dal manuale ufficiale Teenage Engineering (incl. OS 2.5+) e dalla documentazione Playtronica.',
    overview: {
      title: 'Panoramica: Il tuo setup ideale',
      items: [
        '**1 progetto personale** sull’EP-133 (salvato automaticamente, sempre richiamabile).',
        '**4 sample propri** (suoni d’acqua brevi e lunghi) sui gruppi **A, B, C e D**.',
        '**Ogni sample suonabile a varie altezze** su tutti i 12 pad e tramite **TouchMe**.',
        '**Suono organico e morbido** con inviluppi (Envelope), filtro passa-basso, Reverse e Reverb.'
      ]
    },
    sections: [
      {
        id: 'step-1',
        number: '01',
        title: 'Creare e salvare un progetto vuoto',
        blocks: [
          {
            type: 'p',
            text: 'L’EP-133 ha **9 progetti** (`1`–`9`). Di fabbrica `1`–`5` sono demo e **`6`–`9` sono vuoti**.'
          },
          {
            type: 'ol',
            items: [
              'Premi `MAIN` per andare alla schermata principale.',
              'Tieni premuto `MAIN`: il progetto attivo lampeggia sui pad numerici `1`–`9`.',
              'Nel frattempo tieni premuto un pad libero (es. `6`) per circa **1 secondo** finché l’EP-133 non cambia progetto.',
              'Rilascia entrambi i tasti — ora sei nel tuo progetto.'
            ]
          },
          { type: 'h3', text: 'Come funziona il salvataggio?' },
          {
            type: 'ul',
            items: [
              '**Salvataggio automatico:** L’EP-133 salva **ogni modifica** (suoni, volumi, filtri, effetti, pattern) **subito e automaticamente**. Non esiste un tasto “Save”.',
              '**Fissare una scena (`COMMIT`):** Quando vuoi congelare una buona versione dei pattern, premi `SHIFT` + `MAIN`. Copia lo stato attuale nella scena successiva.',
              '**Backup di sicurezza (consigliato):** Collega l’EP-133 via USB-C a Chrome, apri [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) (`EP Tool ↗`) e salva periodicamente una copia in **Backup / Restore**.'
            ]
          }
        ]
      },
      {
        id: 'step-2',
        number: '02',
        title: 'Preparare i 4 sample d’acqua (Sample Slicer)',
        blocks: [
          {
            type: 'p',
            text: 'Prima di caricare i sample sull’EP-133, preparali nella scheda **02 Sample Slicer**:'
          },
          {
            type: 'table',
            headers: ['Gruppo', 'Tipo di sample consigliato', 'Durata', 'Impostazioni Slicer consigliate'],
            rows: [
              [
                '**A**',
                '**Goccia d’acqua / “plop”** breve e nitida',
                '0,2 – 0,8 s',
                'Modalità *One-Shot*, Fade-In `3 ms`, Fade-Out `25 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**B**',
                '**Spruzzo / increspatura** media',
                '1,0 – 2,5 s',
                'Modalità *Phrase*, Fade-In `20 ms`, Fade-Out `80 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**C**',
                'Lungo **ruscello / tappeto d’acqua** calmo',
                '3,0 – 8,0 s',
                'Modalità *Phrase*, Fade-In `60 ms`, Fade-Out `200 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**D**',
                '**Suono speciale** (bolle profonde, tono subacqueo o vetro)',
                '1,5 – 4,0 s',
                'Modalità *Phrase*, Fade-In `30 ms`, Fade-Out `150 ms`, Norm. `-0.3 dB`, Mono'
              ]
            ]
          },
          {
            type: 'callout',
            label: 'Consiglio',
            text: 'Il **Mono** risparmia il 50% di memoria sull’EP-133 e consente fino a **40 secondi** per sample da OS 2.5 (Stereo: 20 s). Con il riverbero stereo dell’EP-133, una sorgente mono resta pulita e definita.'
          }
        ]
      },
      {
        id: 'step-3',
        number: '03',
        title: 'Caricare i 4 sample sui gruppi A, B, C e D',
        blocks: [
          { type: 'p', text: 'Hai due modalità — scegli quella più comoda per te:' },
          { type: 'h3', text: 'Via A: Invio diretto USB-Audio Live-Send (EP-133 OS 2.5+, senza download)' },
          {
            type: 'ol',
            items: [
              'Collega l’EP-133 via **USB-C** allo smartphone o al laptop.',
              'Attiva una sola volta l’audio USB sull’EP-133: `SHIFT` + `ERASE` → scegli `510` (`smp.usb.rec`) (opzionale `511` `smp.usb.mon` per ascoltare).',
              'Premi `SAMPLE` → poi premi `+` finché il display non mostra `USB` come sorgente.',
              'Premi il gruppo `A` → tocca **“Invia selezione via USB”** (conto alla rovescia muto 3s) → durante il conteggio tieni premuto il **Pad `1`** finché il sample non termina.',
              {
                text: 'Ripeti la procedura per:',
                subitems: [
                  'Gruppo `B` → **Pad `1`** (Sample 2)',
                  'Gruppo `C` → **Pad `1`** (Sample 3)',
                  'Gruppo `D` → **Pad `1`** (Sample 4)'
                ]
              },
              'Premi `MAIN` per uscire dalla modalità Sample.'
            ]
          },
          { type: 'h3', text: 'Via B: Tramite Teenage Engineering EP Sample Tool (file WAV)' },
          {
            type: 'ol',
            items: [
              'Esporta i tuoi 4 ritagli in `.wav` (`46875 Hz`).',
              'Apri l’[EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) in Chrome da `EP Tool ↗` e trascina i 4 WAV su quattro slot liberi (segna i numeri a 3 cifre, es. `701`, `702`, `703`, `704`).',
              {
                text: 'Assegnazione sull’EP-133:',
                subitems: [
                  'Gruppo `A` → `SOUND` → tocca **Pad `1`** → tieni premuto `SOUND` e digita `7` `0` `1` → `ENTER`.',
                  'Ripeti per i gruppi `B` (`702`), `C` (`703`) e `D` (`704`).'
                ]
              },
              'Premi `MAIN` per tornare alla schermata principale.'
            ]
          }
        ]
      },
      {
        id: 'step-4',
        number: '04',
        title: 'Suonare ogni sample su tutti i tasti a diverse altezze (KEYS)',
        blocks: [
          { type: 'p', text: 'Questo è l’errore più comune sull’EP-133:' },
          {
            type: 'ul',
            items: [
              '**Senza modalità `KEYS` (`MAIN`):** Ognuno dei 12 pad suona un sample *diverso* (Pad 1–12).',
              '**Con modalità `KEYS` (`KEYS`):** L’**unico** sample selezionato viene distribuito automaticamente in **diverse altezze su tutti i 12 pad** (e tutte le 128 note MIDI!).'
            ]
          },
          { type: 'h3', text: 'Come attivarla' },
          {
            type: 'ol',
            items: [
              'Premi `MAIN`.',
              'Premi il gruppo `A` e tocca brevemente il **Pad `1`** (il tuo 1° sample d’acqua).',
              'Premi `KEYS` (il tasto si illumina).',
              'Ora tutti i 12 pad suonano il Sample A in diverse tonalità!'
            ]
          },
          { type: 'h3', text: 'Impostare scala, tonica e ottava in modalità KEYS' },
          {
            type: 'ul',
            items: [
              'Tieni `KEYS` + `−` / `+`: abbassa / alza l’ottava.',
              'Tieni `KEYS` + `KNOB X` (arancione): scegli la tonica (Key).',
              'Tieni `KEYS` + `KNOB Y` (grigio): scegli la scala — es. Pentatonica o Cromatica (`12T`).'
            ]
          },
          { type: 'h3', text: 'Cambiare live tra A, B, C e D' },
          {
            type: 'p',
            text: 'Tocca semplicemente `A`, `B`, `C` o `D` (e brevemente **Pad `1`** se serve) — l’EP-133 rimane pronto a suonare il suono d’acqua successivo su tutte le altezze.'
          }
        ]
      },
      {
        id: 'step-5',
        number: '05',
        title: 'Controllo con Playtronica TouchMe (anche tutti e 4 i gruppi)',
        blocks: [
          { type: 'h3', text: 'Setup MIDI di base (una volta sola)' },
          {
            type: 'ol',
            items: [
              '**Sull’EP-133:** `SHIFT` + `ERASE` (menu di sistema) → scegli canale MIDI `110` (`mid.chn.all`, tutti i canali) o `111` (`mid.chn.ch.1`) → conferma con `ENTER` → premi `MAIN`.',
              {
                text: '**In questa app (scheda `01 Bridge MIDI`):**',
                subitems: [
                  '**INPUT:** `TouchMe`',
                  '**OUTPUT:** `EP-133`',
                  '**Canale target:** `Originale` (o `Canale 1`)',
                  '**Ottava:** Inizia da `−1` (consiglio chiave: il TouchMe invia di serie note alte `C3`–`C6`, MIDI `48–84`. Con `−1` le note suonano molto più piene e musicali sull’EP-133!).'
                ]
              }
            ]
          },
          { type: 'h3', text: 'Stile 1 (Consigliato): Un suono su tutte le altezze (KEYS ON)' },
          {
            type: 'ul',
            items: [
              'Tieni `KEYS` acceso sull’EP-133.',
              'Il **TouchMe** suona il sample attivo (es. gruppo `A`, Pad `1`) in modo fluido — più il contatto è forte o umido, più la nota sale.',
              'Con una mano premi `A`, `B`, `C` o `D` per cambiare texture d’acqua dal vivo.'
            ]
          },
          { type: 'h3', text: 'Stile 2 (Trucco segreto!): Tutti e 4 i gruppi senza cambiare (KEYS OFF)' },
          {
            type: 'p',
            text: 'Se vuoi che **un solo tocco sul TouchMe attivi automaticamente i gruppi A, B, C e D in base alla pressione**, usa questa mappa MIDI ufficiale dell’EP-133 in modalità `MAIN` (`KEYS` spento):'
          },
          {
            type: 'table',
            headers: ['Note MIDI', 'Destinazione EP-133 (KEYS OFF)'],
            rows: [
              ['`36 – 47`', '**Gruppo A** (tutti i 12 pad)'],
              ['`48 – 59`', '**Gruppo B** (tutti i 12 pad)'],
              ['`60 – 71`', '**Gruppo C** (tutti i 12 pad)'],
              ['`72 – 83`', '**Gruppo D** (tutti i 12 pad)']
            ]
          },
          { type: 'p', text: '**Come configurare questo trucco multi-zona:**' },
          {
            type: 'ol',
            items: [
              'Imposta l’ottava su `−1` nel **Bridge MIDI** (il TouchMe coprirà `36–72` invece di `48–84`, oppure `0` per `48–84`).',
              'Nel **Gruppo A**, assegna il Sample 1 a più pad (es. 1–6) e accordali leggermente diversi via `SOUND` → Pitch (es. `-4`, `-2`, `0`, `+2`, `+5`, `+7`).',
              'Fai lo stesso nei **Gruppi B** (Sample 2), **C** (Sample 3) e **D** (Sample 4).',
              'Spegni `KEYS` (modalità `MAIN`).',
              '**Risultato:** Un tocco leggero suona i suoni profondi del **Gruppo A**, medio passa a **B** e **C**, contatto forte (o immersione in acqua!) attiva **D** — **tutti e 4 rispondono senza cambiare gruppo!**'
            ]
          },
          {
            type: 'callout',
            label: 'Idea bonus (Live-Looping)',
            text: 'In modalità `KEYS`, registra prima un lungo tappeto d’acqua del **Gruppo C** in loop (`RECORD` + `PLAY`), lascialo scorrere in sottofondo e passa al **Gruppo A** (gocce) per suonare melodie dal vivo col **TouchMe**!'
          }
        ]
      },
      {
        id: 'step-6',
        number: '06',
        title: '6 trucchi Sound Design per suoni d’acqua meravigliosi',
        blocks: [
          {
            type: 'p',
            text: 'Le registrazioni grezze d’acqua possono sembrare fruscianti o tagliate di netto. Con questi 6 accorgimenti su EP-133 e TouchMe diventano paesaggi sonori caldi e magici:'
          },
          { type: 'h3', text: '1. Play-Mode adatto a sample brevi vs lunghi (SHIFT + SOUND)' },
          { type: 'p', text: 'Seleziona il pad → `SHIFT` + `SOUND` → prima pagina `SND`:' },
          {
            type: 'ul',
            items: [
              '**Gocce brevi (Gruppo A):** `ONE` (One-Shot) → ogni goccia suona fino in fondo anche con un tocco brevissimo.',
              '**Tappeti lunghi (Gruppi B / C / D):** `KEY` (Gate) o `LEG` (Legato) → il suono dura finché tocchi, e `LEG` rende più fluidi i cambi di nota.'
            ]
          },
          { type: 'h3', text: '2. Inviluppo morbido anti-clic (SHIFT + SOUND → + fino a ENV)' },
          { type: 'p', text: 'Il **trucco più importante per suoni organici**:' },
          {
            type: 'ul',
            items: [
              '`KNOB X` (Attack): gira leggermente a destra → l’acqua entra dolcemente senza colpi secchi.',
              '`KNOB Y` (Release): gira bene a destra → rilasciando il TouchMe, il suono sfuma con naturalezza!',
              '*Consiglio:* tieni premuto `SHIFT` mentre ruoti per una regolazione fine.'
            ]
          },
          { type: 'h3', text: '3. Onde al contrario magiche (SHIFT + SOUND → + fino a TIM, OS 2.5+)' },
          {
            type: 'ul',
            items: [
              'Nella pagina `TIM`, imposta `KNOB X` su `REV` (Reverse).',
              'Gocce e spruzzi al contrario diventano onde ambient sognanti — provalo soprattutto sul **Gruppo D**!'
            ]
          },
          { type: 'h3', text: '4. Spazio e profondità con Reverb, Delay o Chorus (tasto FX)' },
          {
            type: 'ol',
            items: [
              {
                text: 'Premi `FX` → scegli `REVERB` (o `DELAY` / `CHORUS`) con `−` / `+`.',
                subitems: [
                  '`KNOB X` (Length): medio-alto (crea un ampio spazio grotta/oceano).',
                  '`KNOB Y` (Color): leggermente a sinistra (“più scuro”) — elimina il sibilo aspro e rende il riverbero vellutato!'
                ]
              },
              '**Livello FX per gruppo:** Premi `A`, `B`, `C` o `D`, tieni `FADER` e tocca il pad `FX` → alza il fader. *Esempio:* tanto riverbero/delay sulle gocce (A), un po’ meno sul ruscello (C).'
            ]
          },
          { type: 'h3', text: '5. Ammorbidire il fruscio acuto (Filtro Low-Pass sul Fader)' },
          {
            type: 'ul',
            items: [
              'L’acqua ha molte alte frequenze. Scegli un gruppo (es. **C**) → tieni `FADER` e tocca il pad `LPF` (filtro passa-basso).',
              'Abbassa un po’ il fader: il fruscio si trasforma in un caldo suono **subacqueo / ambient**. Alzandolo piano mentre suoni, il suono “riemerge” splendidamente!'
            ]
          },
          { type: 'h3', text: '6. Regolare al meglio il TouchMe' },
          {
            type: 'ul',
            items: [
              '**Scegli la scala pentatonica:** Sul retro del TouchMe imposta gli anelli `SCALE` su **Pentatonica** (5 note armoniose — non suonerà mai stonato!).',
              {
                text: '**Regolazione fine in Chrome** ([settings.playtronica.com/#/touchme](https://settings.playtronica.com/#/touchme)):',
                subitems: [
                  '**Attiva Humanize:** Varia leggermente la dinamica di ogni nota (invece di 127 fisso) → gocce e onde molto più vive!',
                  '**Riduci Custom Range:** Es. da `C3` a `C5` (2 ottave invece di 3); note come `C6` risultano spesso troppo sottili.',
                  '**Regola Sensitivity:** Usando acqua vera (ciotola + pinzetta a coccodrillo) come sensore, l’acqua conduce molto — abbassa leggermente la sensibilità per transizioni fluide.'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'step-7',
        number: '07',
        title: 'Promemoria rapido (tasti essenziali EP-133 K.O. II)',
        blocks: [
          {
            type: 'table',
            headers: ['Azione', 'Combinazione sull’EP-133'],
            rows: [
              ['Cambiare progetto (`1`–`9`, `6`–`9` vuoti)', 'Tieni `MAIN` + numero `1`–`9` (~1 s)'],
              ['Salvare / duplicare la scena attuale', '`SHIFT` + `MAIN` (*Commit*)'],
              ['Suonare un suono in diverse altezze', 'Gruppo `A` / `B` / `C` / `D` → Pad → `KEYS`'],
              ['Cambiare ottava in modalità `KEYS`', 'Tieni `KEYS` + `−` / `+`'],
              ['Tonica / scala in modalità `KEYS`', 'Tieni `KEYS` + `KNOB X` / `KNOB Y`'],
              ['Aprire Play-Mode / Envelope / Reverse', 'Tocca pad → `SHIFT` + `SOUND` → `−` / `+`'],
              ['Regolazione fine delle manopole', 'Tieni `SHIFT` + `KNOB X` / `KNOB Y`'],
              ['Scegliere effetto (Reverb / Delay / Chorus)', '`FX` → `−` / `+`'],
              ['Assegnare fader a Volume / Filtro / FX', 'Tieni `FADER` + pad (`LVL`, `LPF`, `FX`, …)'],
              ['Menu di sistema (MIDI `110`, USB-Rec `510`, USB-Mon `511`)', '`SHIFT` + `ERASE` → numero → `ENTER`'],
              ['Torna alla schermata principale', '`MAIN`']
            ]
          }
        ]
      }
    ]
  },

  es: {
    title: 'Guía: EP-133 K.O. II + Playtronica TouchMe',
    shortNote:
      'Esta guía cubre el **Teenage Engineering EP-133 K.O. II** junto con el **Playtronica TouchMe** y esta **app web TouchMe → EP-133** (Puente MIDI + Sample Slicer). Todos los atajos corresponden al manual oficial de Teenage Engineering (incl. OS 2.5+) y la documentación de Playtronica.',
    overview: {
      title: 'Resumen: Tu configuración ideal',
      items: [
        '**1 proyecto propio** en el EP-133 (guardado automático, recuperable en cualquier momento).',
        '**4 samples propios** (sonidos de agua cortos y largos) repartidos en los grupos **A, B, C y D**.',
        '**Cada sample tocable en distintas alturas** desde los 12 pads y con el **TouchMe**.',
        '**Sonido orgánico y suave** usando envolventes (Envelope), filtro paso bajo, Reverse y Reverb.'
      ]
    },
    sections: [
      {
        id: 'step-1',
        number: '01',
        title: 'Crear y guardar tu proyecto vacío',
        blocks: [
          {
            type: 'p',
            text: 'El EP-133 tiene **9 proyectos** (`1`–`9`). De fábrica, `1`–`5` son demos y **`6`–`9` están vacíos**.'
          },
          {
            type: 'ol',
            items: [
              'Pulsa `MAIN` para volver a la pantalla principal.',
              'Mantén pulsado `MAIN`: el proyecto activo parpadea en los pads numéricos `1`–`9`.',
              'Sin soltarlo, mantén pulsado un pad libre (p. ej. `6`) durante aprox. **1 segundo** hasta que cambie de proyecto.',
              'Suelta ambos botones — ya estás en tu propio proyecto.'
            ]
          },
          { type: 'h3', text: '¿Cómo se guarda?' },
          {
            type: 'ul',
            items: [
              '**Guardado automático:** El EP-133 guarda **cada cambio** (sonidos, volúmenes, filtros, efectos, patrones) **de inmediato y automáticamente**. No existe un botón “Save”.',
              '**Guardar una escena (`COMMIT`):** Cuando grabes patrones y quieras congelar una buena versión, pulsa `SHIFT` + `MAIN`. Copia el estado actual a la siguiente escena.',
              '**Copia de seguridad (recomendado):** Conecta el EP-133 por USB-C a Chrome, abre [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) (`EP Tool ↗`) y crea copias periódicas en **Backup / Restore**.'
            ]
          }
        ]
      },
      {
        id: 'step-2',
        number: '02',
        title: 'Preparar los 4 samples de agua (Sample Slicer)',
        blocks: [
          {
            type: 'p',
            text: 'Antes de llevar los samples al EP-133, prepáralos en la pestaña **02 Sample Slicer**:'
          },
          {
            type: 'table',
            headers: ['Grupo', 'Tipo de sample recomendado', 'Duración', 'Ajustes de Slicer recomendados'],
            rows: [
              [
                '**A**',
                '**Gota de agua / “plop”** corta y clara',
                '0,2 – 0,8 s',
                'Modo *One-Shot*, Fade-In `3 ms`, Fade-Out `25 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**B**',
                '**Salpicadura / chapoteo** medio',
                '1,0 – 2,5 s',
                'Modo *Phrase*, Fade-In `20 ms`, Fade-Out `80 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**C**',
                '**Arroyo / colchón de agua** largo y suave',
                '3,0 – 8,0 s',
                'Modo *Phrase*, Fade-In `60 ms`, Fade-Out `200 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**D**',
                '**Sonido especial** (burbujeo grave, tono submarino o cristal)',
                '1,5 – 4,0 s',
                'Modo *Phrase*, Fade-In `30 ms`, Fade-Out `150 ms`, Norm. `-0.3 dB`, Mono'
              ]
            ]
          },
          {
            type: 'callout',
            label: 'Consejo',
            text: '**Mono** ahorra un 50 % de memoria en el EP-133 y permite hasta **40 segundos** por sample desde OS 2.5 (Estéreo: 20 s). Con la reverb estéreo del EP-133, una fuente mono suena muy limpia y definida.'
          }
        ]
      },
      {
        id: 'step-3',
        number: '03',
        title: 'Cargar los 4 samples en los grupos A, B, C y D',
        blocks: [
          { type: 'p', text: 'Tienes dos formas — elige la que te resulte más cómoda:' },
          { type: 'h3', text: 'Vía A: Envío directo USB-Audio Live-Send (EP-133 OS 2.5+, sin descargas)' },
          {
            type: 'ol',
            items: [
              'Conecta el EP-133 por **USB-C** a tu móvil o portátil.',
              'Activa el audio USB una sola vez en el EP-133: `SHIFT` + `ERASE` → elige `510` (`smp.usb.rec`) (opcional `511` `smp.usb.mon` para monitorear).',
              'Pulsa `SAMPLE` → luego `+` hasta que la pantalla muestre `USB` como fuente.',
              'Pulsa el grupo `A` → toca **“Enviar selección por USB”** (cuenta atrás silenciosa de 3s) → durante la cuenta atrás mantén pulsado el **Pad `1`** hasta que termine el sample.',
              {
                text: 'Repite lo mismo para:',
                subitems: [
                  'Grupo `B` → **Pad `1`** (Sample 2)',
                  'Grupo `C` → **Pad `1`** (Sample 3)',
                  'Grupo `D` → **Pad `1`** (Sample 4)'
                ]
              },
              'Pulsa `MAIN` para salir del modo Sample.'
            ]
          },
          { type: 'h3', text: 'Vía B: Mediante Teenage Engineering EP Sample Tool (archivos WAV)' },
          {
            type: 'ol',
            items: [
              'Exporta tus 4 cortes como `.wav` (`46875 Hz`).',
              'Abre el [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) oficial en Chrome con `EP Tool ↗` y arrastra los 4 WAV a cuatro ranuras libres (apunta los números de 3 dígitos, ej. `701`, `702`, `703`, `704`).',
              {
                text: 'Asignación en el EP-133:',
                subitems: [
                  'Grupo `A` → `SOUND` → toca **Pad `1`** → mantén `SOUND` y marca `7` `0` `1` → `ENTER`.',
                  'Repite para los grupos `B` (`702`), `C` (`703`) y `D` (`704`).'
                ]
              },
              'Pulsa `MAIN` para volver a la pantalla principal.'
            ]
          }
        ]
      },
      {
        id: 'step-4',
        number: '04',
        title: 'Tocar cada sample en distintas alturas con todos los pads (KEYS)',
        blocks: [
          { type: 'p', text: 'Aquí está el tropiezo más habitual con el EP-133:' },
          {
            type: 'ul',
            items: [
              '**Sin modo `KEYS` (`MAIN`):** Cada uno de los 12 pads dispara un sample *distinto* (Pads 1–12).',
              '**Con modo `KEYS` (`KEYS`):** El **único** sample seleccionado se reparte automáticamente en **distintas notas en los 12 pads** (¡y las 128 notas MIDI!).'
            ]
          },
          { type: 'h3', text: 'Cómo activarlo' },
          {
            type: 'ol',
            items: [
              'Pulsa `MAIN`.',
              'Pulsa el grupo `A` y toca brevemente el **Pad `1`** (tu 1.er sample de agua).',
              'Pulsa `KEYS` (el botón se ilumina).',
              '¡Ahora los 12 pads tocan el Sample A en distintas alturas!'
            ]
          },
          { type: 'h3', text: 'Ajustar escala, tónica y octava en modo KEYS' },
          {
            type: 'ul',
            items: [
              'Mantén `KEYS` + `−` / `+`: bajar / subir octava.',
              'Mantén `KEYS` + `KNOB X` (naranja): elegir tónica (Key).',
              'Mantén `KEYS` + `KNOB Y` (gris): elegir escala — p. ej. Pentatónica o Cromática (`12T`).'
            ]
          },
          { type: 'h3', text: 'Cambiar en directo entre A, B, C y D' },
          {
            type: 'p',
            text: 'Solo pulsa `A`, `B`, `C` o `D` (y brevemente el **Pad `1`** si hace falta) — el EP-133 queda listo para tocar el siguiente sonido de agua en todas las notas.'
          }
        ]
      },
      {
        id: 'step-5',
        number: '05',
        title: 'Control con Playtronica TouchMe (incl. los 4 grupos)',
        blocks: [
          { type: 'h3', text: 'Ajuste MIDI inicial (una sola vez)' },
          {
            type: 'ol',
            items: [
              '**En el EP-133:** `SHIFT` + `ERASE` (menú del sistema) → elige canal MIDI `110` (`mid.chn.all`, todos los canales) o `111` (`mid.chn.ch.1`) → confirma con `ENTER` → pulsa `MAIN`.',
              {
                text: '**En esta app (pestaña `01 Puente MIDI`):**',
                subitems: [
                  '**INPUT:** `TouchMe`',
                  '**OUTPUT:** `EP-133`',
                  '**Canal destino:** `Original` (o `Canal 1`)',
                  '**Octava:** Empieza con `−1` (truco clave: el TouchMe envía notas muy agudas de fábrica, `C3`–`C6`, MIDI `48–84`. Con `−1` suenan mucho más llenas y musicales en el EP-133).'
                ]
              }
            ]
          },
          { type: 'h3', text: 'Forma 1 (Recomendada): Un sonido en todas las alturas (KEYS ON)' },
          {
            type: 'ul',
            items: [
              'Mantén `KEYS` activado en el EP-133.',
              'El **TouchMe** recorre todas las alturas del sample activo (ej. grupo `A`, Pad `1`) — cuanto más fuerte o húmedo el contacto, más aguda la nota.',
              'Con una mano cambias entre `A`, `B`, `C` y `D` en directo para alternar tus 4 texturas de agua.'
            ]
          },
          { type: 'h3', text: 'Forma 2 (¡Truco secreto!): Los 4 grupos sin cambiar (KEYS OFF)' },
          {
            type: 'p',
            text: 'Si quieres que **un solo toque del TouchMe dispare automáticamente los 4 grupos A, B, C y D según la fuerza**, usa este mapa MIDI oficial del EP-133 en modo `MAIN` (`KEYS` apagado):'
          },
          {
            type: 'table',
            headers: ['Notas MIDI', 'Destino en el EP-133 (KEYS OFF)'],
            rows: [
              ['`36 – 47`', '**Grupo A** (los 12 pads)'],
              ['`48 – 59`', '**Grupo B** (los 12 pads)'],
              ['`60 – 71`', '**Grupo C** (los 12 pads)'],
              ['`72 – 83`', '**Grupo D** (los 12 pads)']
            ]
          },
          { type: 'p', text: '**Cómo configurar este truco multizona:**' },
          {
            type: 'ol',
            items: [
              'Pon la octava en `−1` en el **Puente MIDI** (así TouchMe cubre `36–72` en lugar de `48–84`, o `0` para `48–84`).',
              'En el **Grupo A**, coloca tu 1.er sample en varios pads (ej. 1–6) y afínalos distinto con `SOUND` → Pitch (ej. `-4`, `-2`, `0`, `+2`, `+5`, `+7`).',
              'Haz lo mismo en los **Grupos B** (Sample 2), **C** (Sample 3) y **D** (Sample 4).',
              'Desactiva `KEYS` (modo `MAIN`).',
              '**Resultado:** Un toque suave dispara sonidos graves del **Grupo A**, contacto medio pasa a **B** y **C**, y contacto fuerte (¡o sumergir en agua!) dispara **D** — **los 4 responden sin cambiar nada en el EP-133.**'
            ]
          },
          {
            type: 'callout',
            label: 'Idea extra (Live-Looping)',
            text: 'En modo `KEYS`, graba primero un colchón de agua largo del **Grupo C** en bucle (`RECORD` + `PLAY`), déjalo sonar de fondo y cambia al **Grupo A** (gotas) para tocar melodías encima en directo con el **TouchMe**.'
          }
        ]
      },
      {
        id: 'step-6',
        number: '06',
        title: '6 trucos de diseño sonoro para sonidos de agua hermosos',
        blocks: [
          {
            type: 'p',
            text: 'Las grabaciones crudas de agua a veces suenan ásperas o cortadas. Con estos 6 ajustes en el EP-133 y TouchMe se convierten en paisajes cálidos y mágicos:'
          },
          { type: 'h3', text: '1. Play-Mode adecuado a samples cortos vs largos (SHIFT + SOUND)' },
          { type: 'p', text: 'Elige tu pad → pulsa `SHIFT` + `SOUND` → primera página `SND`:' },
          {
            type: 'ul',
            items: [
              '**Gotas cortas (Grupo A):** `ONE` (One-Shot) → cada gota suena completa incluso con un toque mínimo.',
              '**Colchones largos (Grupos B / C / D):** `KEY` (Gate) o `LEG` (Legato) → suena solo mientras tocas, y `LEG` suaviza los cambios de nota.'
            ]
          },
          { type: 'h3', text: '2. Envolvente suave contra clics (SHIFT + SOUND → + hasta ENV)' },
          { type: 'p', text: 'El **truco más importante para sonidos orgánicos**:' },
          {
            type: 'ul',
            items: [
              '`KNOB X` (Attack): gira un poco a la derecha → el agua entra suave en vez de golpear.',
              '`KNOB Y` (Release): gira bastante a la derecha → al soltar el TouchMe, el agua se desvanece suavemente.',
              '*Consejo:* mantén `SHIFT` al girar para ajuste fino.'
            ]
          },
          { type: 'h3', text: '3. Olas mágicas en reversa (SHIFT + SOUND → + hasta TIM, OS 2.5+)' },
          {
            type: 'ul',
            items: [
              'En la página `TIM`, gira `KNOB X` hasta `REV` (Reverse).',
              'Las gotas y chapoteos al revés suenan como olas ambient de ensueño — pruébalo especialmente en el **Grupo D**.'
            ]
          },
          { type: 'h3', text: '4. Espacio y profundidad con Reverb, Delay o Chorus (botón FX)' },
          {
            type: 'ol',
            items: [
              {
                text: 'Pulsa `FX` → elige `REVERB` (o `DELAY` / `CHORUS`) con `−` / `+`.',
                subitems: [
                  '`KNOB X` (Length): medio a alto (crea un amplio espacio de cueva u océano).',
                  '`KNOB Y` (Color): gira un poco a la izquierda (“más oscuro”) — quita el siseo duro y vuelve la reverb aterciopelada.'
                ]
              },
              '**Nivel FX por grupo:** Pulsa `A`, `B`, `C` o `D`, mantén `FADER` y toca el pad `FX` → sube el fader. *Ejemplo:* mucha reverb/delay en gotas (A), menos en arroyo largo (C).'
            ]
          },
          { type: 'h3', text: '5. Suavizar el siseo agudo (Filtro paso bajo en el Fader)' },
          {
            type: 'ul',
            items: [
              'El agua tiene muchas frecuencias agudas. Elige un grupo (p. ej. **C**) → mantén `FADER` y pulsa el pad `LPF` (filtro paso bajo).',
              'Baja un poco el fader: el siseo se transforma en un cálido ambiente **submarino**. Subiéndolo despacio al tocar, el sonido “emerge” con magia.'
            ]
          },
          { type: 'h3', text: '6. Ajustar el propio TouchMe' },
          {
            type: 'ul',
            items: [
              '**Escala pentatónica:** En la parte trasera del TouchMe, pon los anillos `SCALE` en **Pentatónica** (5 notas armónicas — nunca suena desafinado).',
              {
                text: '**Ajuste fino en Chrome** ([settings.playtronica.com/#/touchme](https://settings.playtronica.com/#/touchme)):',
                subitems: [
                  '**Activar Humanize:** Varía ligeramente la intensidad de cada nota (en vez de 127 fijo) → gotas y olas mucho más vivas.',
                  '**Acotar Custom Range:** Ej. de `C3` a `C5` (2 octavas en vez de 3); `C6` suele sonar demasiado agudo en muestras de agua.',
                  '**Ajustar Sensitivity:** Si usas agua real (cuenco + pinza cocodrilo) como sensor, conduce muy bien — baja un poco la sensibilidad para transiciones suaves.'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'step-7',
        number: '07',
        title: 'Chuleta rápida (atajos clave del EP-133 K.O. II)',
        blocks: [
          {
            type: 'table',
            headers: ['Acción', 'Combinación en el EP-133'],
            rows: [
              ['Cambiar proyecto (`1`–`9`, `6`–`9` vacíos)', 'Mantén `MAIN` + número `1`–`9` (~1 s)'],
              ['Guardar / duplicar escena actual', '`SHIFT` + `MAIN` (*Commit*)'],
              ['Tocar un sonido en varias notas', 'Grupo `A` / `B` / `C` / `D` → Pad → `KEYS`'],
              ['Cambiar octava en modo `KEYS`', 'Mantén `KEYS` + `−` / `+`'],
              ['Tónica / escala en modo `KEYS`', 'Mantén `KEYS` + `KNOB X` / `KNOB Y`'],
              ['Abrir Play-Mode / Envelope / Reverse', 'Toca pad → `SHIFT` + `SOUND` → `−` / `+`'],
              ['Ajuste fino de potenciómetros', 'Mantén `SHIFT` + `KNOB X` / `KNOB Y`'],
              ['Elegir efecto (Reverb / Delay / Chorus)', '`FX` → `−` / `+`'],
              ['Asignar fader a Volumen / Filtro / FX', 'Mantén `FADER` + pad (`LVL`, `LPF`, `FX`, …)'],
              ['Menú de sistema (MIDI `110`, USB-Rec `510`, USB-Mon `511`)', '`SHIFT` + `ERASE` → número → `ENTER`'],
              ['Volver a la pantalla principal', '`MAIN`']
            ]
          }
        ]
      }
    ]
  },

  pt: {
    title: 'Guia: EP-133 K.O. II + Playtronica TouchMe',
    shortNote:
      'Este guia aborda o **Teenage Engineering EP-133 K.O. II** com o **Playtronica TouchMe** e este **app web TouchMe → EP-133** (Ponte MIDI + Sample Slicer). Todos os atalhos seguem o manual oficial da Teenage Engineering (incl. OS 2.5+) e a documentação da Playtronica.',
    overview: {
      title: 'Visão geral: Seu setup ideal',
      items: [
        '**1 projeto próprio** no EP-133 (salvo automaticamente, sempre pronto para uso).',
        '**4 samples próprios** (sons de água curtos e longos) distribuídos nos grupos **A, B, C e D**.',
        '**Cada sample tocável em várias alturas** nos 12 pads e via **TouchMe**.',
        '**Som orgânico e suave** usando envelopes, filtro passa-baixa, Reverse e Reverb.'
      ]
    },
    sections: [
      {
        id: 'step-1',
        number: '01',
        title: 'Criar e salvar seu projeto vazio',
        blocks: [
          {
            type: 'p',
            text: 'O EP-133 possui **9 projetos** (`1`–`9`). De fábrica, `1`–`5` são demos e **`6`–`9` vêm vazios**.'
          },
          {
            type: 'ol',
            items: [
              'Pressione `MAIN` para ir à tela inicial.',
              'Segure `MAIN`: o projeto ativo pisca nos pads numéricos `1`–`9`.',
              'Enquanto segura, mantenha pressionado um pad livre (ex.: `6`) por cerca de **1 segundo** até o EP-133 trocar de projeto.',
              'Solte as duas teclas — agora você está no seu próprio projeto.'
            ]
          },
          { type: 'h3', text: 'Como funciona o salvamento?' },
          {
            type: 'ul',
            items: [
              '**Salvamento automático:** O EP-133 salva **cada alteração** (sons, volumes, filtros, efeitos, patterns) **imediatamente e automaticamente**. Não existe botão “Save”.',
              '**Congelar cena (`COMMIT`):** Ao gravar patterns e quiser salvar uma boa versão, pressione `SHIFT` + `MAIN`. Isso copia o estado atual para a próxima cena.',
              '**Backup de segurança (recomendado):** Conecte o EP-133 por USB-C ao Chrome, abra o [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) (`EP Tool ↗`) e faça backups ocasionais em **Backup / Restore**.'
            ]
          }
        ]
      },
      {
        id: 'step-2',
        number: '02',
        title: 'Preparar os 4 samples de água (Sample Slicer)',
        blocks: [
          {
            type: 'p',
            text: 'Antes de enviar os samples ao EP-133, prepare-os na aba **02 Sample Slicer**:'
          },
          {
            type: 'table',
            headers: ['Grupo', 'Tipo de sample recomendado', 'Duração', 'Ajustes recomendados no Slicer'],
            rows: [
              [
                '**A**',
                '**Gota d’água / “plop”** curta e nítida',
                '0,2 – 0,8 s',
                'Modo *One-Shot*, Fade-In `3 ms`, Fade-Out `25 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**B**',
                '**Respingo / marola** média',
                '1,0 – 2,5 s',
                'Modo *Phrase*, Fade-In `20 ms`, Fade-Out `80 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**C**',
                '**Riacho / cama de água** longa e calma',
                '3,0 – 8,0 s',
                'Modo *Phrase*, Fade-In `60 ms`, Fade-Out `200 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**D**',
                '**Som especial** (borbulhar grave, tom subaquático ou vidro)',
                '1,5 – 4,0 s',
                'Modo *Phrase*, Fade-In `30 ms`, Fade-Out `150 ms`, Norm. `-0.3 dB`, Mono'
              ]
            ]
          },
          {
            type: 'callout',
            label: 'Dica',
            text: '**Mono** economiza 50% de memória no EP-133 e permite até **40 segundos** por sample a partir do OS 2.5 (Estéreo: 20 s). Com o reverb estéreo do EP-133, uma fonte mono soa muito limpa e definida.'
          }
        ]
      },
      {
        id: 'step-3',
        number: '03',
        title: 'Carregar os 4 samples nos grupos A, B, C e D',
        blocks: [
          { type: 'p', text: 'Há duas formas — escolha a mais prática para você:' },
          { type: 'h3', text: 'Via A: Envio direto USB-Audio Live-Send (EP-133 OS 2.5+, sem baixar arquivos)' },
          {
            type: 'ol',
            items: [
              'Conecte o EP-133 via **USB-C** ao celular ou notebook.',
              'Ative o áudio USB uma vez no EP-133: `SHIFT` + `ERASE` → escolha `510` (`smp.usb.rec`) (opcional `511` `smp.usb.mon` para monitorar).',
              'Pressione `SAMPLE` → depois `+` até aparecer `USB` como fonte de gravação.',
              'Pressione o grupo `A` → toque em **“Enviar seleção por USB”** (contagem silenciosa de 3s) → durante a contagem segure o **Pad `1`** até o sample terminar.',
              {
                text: 'Repita o processo para:',
                subitems: [
                  'Grupo `B` → **Pad `1`** (Sample 2)',
                  'Grupo `C` → **Pad `1`** (Sample 3)',
                  'Grupo `D` → **Pad `1`** (Sample 4)'
                ]
              },
              'Saia do modo Sample com `MAIN`.'
            ]
          },
          { type: 'h3', text: 'Via B: Pelo Teenage Engineering EP Sample Tool (arquivos WAV)' },
          {
            type: 'ol',
            items: [
              'Exporte seus 4 trechos em `.wav` (`46875 Hz`).',
              'Abra o [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) no Chrome via `EP Tool ↗` e arraste os 4 WAV para quatro slots livres (anote os números de 3 dígitos, ex.: `701`, `702`, `703`, `704`).',
              {
                text: 'Atribua no EP-133:',
                subitems: [
                  'Grupo `A` → `SOUND` → toque no **Pad `1`** → segure `SOUND` e digite `7` `0` `1` → `ENTER`.',
                  'Repita para os grupos `B` (`702`), `C` (`703`) e `D` (`704`).'
                ]
              },
              'Volte à tela inicial com `MAIN`.'
            ]
          }
        ]
      },
      {
        id: 'step-4',
        number: '04',
        title: 'Tocar cada sample em várias notas em todos os pads (KEYS)',
        blocks: [
          { type: 'p', text: 'Aqui está a dúvida mais comum no EP-133:' },
          {
            type: 'ul',
            items: [
              '**Sem o modo `KEYS` (`MAIN`):** Cada um dos 12 pads dispara um sample *diferente* (Pads 1–12).',
              '**Com o modo `KEYS` (`KEYS`):** O **único** sample selecionado é distribuído em **várias notas nos 12 pads** (e em todas as 128 notas MIDI!).'
            ]
          },
          { type: 'h3', text: 'Como ativar' },
          {
            type: 'ol',
            items: [
              'Pressione `MAIN`.',
              'Pressione o grupo `A` e dê um toque rápido no **Pad `1`** (seu 1º sample de água).',
              'Pressione `KEYS` (o botão acende).',
              'Agora todos os 12 pads tocam o Sample A em diferentes alturas!'
            ]
          },
          { type: 'h3', text: 'Ajustar escala, tônica e oitava no modo KEYS' },
          {
            type: 'ul',
            items: [
              'Segure `KEYS` + `−` / `+`: descer / subir oitava.',
              'Segure `KEYS` + `KNOB X` (laranja): escolher a nota fundamental (Key).',
              'Segure `KEYS` + `KNOB Y` (cinza): escolher a escala — ex.: Pentatônica ou Cromática (`12T`).'
            ]
          },
          { type: 'h3', text: 'Trocar ao vivo entre A, B, C e D' },
          {
            type: 'p',
            text: 'Basta tocar em `A`, `B`, `C` ou `D` (e rapidamente no **Pad `1`** se precisar) — o EP-133 continua pronto para tocar o próximo som de água em todas as notas.'
          }
        ]
      },
      {
        id: 'step-5',
        number: '05',
        title: 'Controle com Playtronica TouchMe (incl. todos os 4 grupos)',
        blocks: [
          { type: 'h3', text: 'Configuração MIDI inicial (apenas uma vez)' },
          {
            type: 'ol',
            items: [
              '**No EP-133:** `SHIFT` + `ERASE` (menu do sistema) → escolha o canal MIDI `110` (`mid.chn.all`, todos os canais) ou `111` (`mid.chn.ch.1`) → confirme com `ENTER` → pressione `MAIN`.',
              {
                text: '**Neste app (aba `01 Ponte MIDI`):**',
                subitems: [
                  '**INPUT:** `TouchMe`',
                  '**OUTPUT:** `EP-133`',
                  '**Canal destino:** `Original` (ou `Canal 1`)',
                  '**Oitava:** Comece em `−1` (dica essencial: o TouchMe envia notas agudas de fábrica, `C3`–`C6`, MIDI `48–84`. Com `−1`, o som no EP-133 fica muito mais encorpado e musical!).'
                ]
              }
            ]
          },
          { type: 'h3', text: 'Modo 1 (Recomendado): Um som em todas as alturas (KEYS ON)' },
          {
            type: 'ul',
            items: [
              'Deixe `KEYS` ligado no EP-133.',
              'O **TouchMe** toca o sample ativo (ex.: grupo `A`, Pad `1`) de forma fluida — quanto mais forte ou úmido o contato, mais aguda a nota.',
              'Com uma mão, alterne entre `A`, `B`, `C` e `D` no EP-133 para trocar de textura ao vivo.'
            ]
          },
          { type: 'h3', text: 'Modo 2 (Truque secreto!): Todos os 4 grupos sem trocar (KEYS OFF)' },
          {
            type: 'p',
            text: 'Se quiser que **um único toque no TouchMe acione automaticamente os grupos A, B, C e D conforme a intensidade**, use este mapa MIDI oficial do EP-133 no modo `MAIN` (`KEYS` desligado):'
          },
          {
            type: 'table',
            headers: ['Notas MIDI', 'Destino no EP-133 (KEYS OFF)'],
            rows: [
              ['`36 – 47`', '**Grupo A** (todos os 12 pads)'],
              ['`48 – 59`', '**Grupo B** (todos os 12 pads)'],
              ['`60 – 71`', '**Grupo C** (todos os 12 pads)'],
              ['`72 – 83`', '**Grupo D** (todos os 12 pads)']
            ]
          },
          { type: 'p', text: '**Como montar este truque multizona:**' },
          {
            type: 'ol',
            items: [
              'Coloque a oitava em `−1` na **Ponte MIDI** (o TouchMe cobrirá `36–72` em vez de `48–84`, ou `0` para `48–84`).',
              'No **Grupo A**, coloque o Sample 1 em vários pads (ex.: 1–6) e afine cada um diferente via `SOUND` → Pitch (ex.: `-4`, `-2`, `0`, `+2`, `+5`, `+7`).',
              'Faça o mesmo nos **Grupos B** (Sample 2), **C** (Sample 3) e **D** (Sample 4).',
              'Desligue `KEYS` (modo `MAIN`).',
              '**Resultado:** Toque leve aciona graves do **Grupo A**, médio passa para **B** e **C**, contato forte (ou mergulhar na água!) dispara **D** — **todos os 4 respondem sem precisar trocar!**'
            ]
          },
          {
            type: 'callout',
            label: 'Ideia bônus (Live-Looping)',
            text: 'No modo `KEYS`, grave primeiro uma cama longa de água do **Grupo C** em loop (`RECORD` + `PLAY`), deixe tocar ao fundo e mude para o **Grupo A** (gotas) para improvisar melodias ao vivo com o **TouchMe**!'
          }
        ]
      },
      {
        id: 'step-6',
        number: '06',
        title: '6 truques de Sound Design para sons de água encantadores',
        blocks: [
          {
            type: 'p',
            text: 'Gravações cruas de água podem soar chiadas ou cortadas. Com estes 6 ajustes no EP-133 e no TouchMe, viram paisagens sonoras quentes e mágicas:'
          },
          { type: 'h3', text: '1. Play-Mode ideal para samples curtos vs longos (SHIFT + SOUND)' },
          { type: 'p', text: 'Selecione o pad → `SHIFT` + `SOUND` → primeira página `SND`:' },
          {
            type: 'ul',
            items: [
              '**Gotas curtas (Grupo A):** `ONE` (One-Shot) → cada gota soa inteira mesmo num toque bem rápido.',
              '**Camas longas (Grupos B / C / D):** `KEY` (Gate) ou `LEG` (Legato) → o som dura enquanto você toca, e `LEG` suaviza as mudanças de nota.'
            ]
          },
          { type: 'h3', text: '2. Envelope suave contra cliques (SHIFT + SOUND → + até ENV)' },
          { type: 'p', text: 'O **truque mais importante para sons orgânicos**:' },
          {
            type: 'ul',
            items: [
              '`KNOB X` (Attack): gire um pouco para a direita → a água entra suave sem estalos.',
              '`KNOB Y` (Release): gire bem para a direita → ao soltar o TouchMe, o som desaparece suavemente!',
              '*Dica:* segure `SHIFT` ao girar para ajuste fino.'
            ]
          },
          { type: 'h3', text: '3. Ondas mágicas ao contrário (SHIFT + SOUND → + até TIM, OS 2.5+)' },
          {
            type: 'ul',
            items: [
              'Na página `TIM`, ajuste `KNOB X` para `REV` (Reverse).',
              'Gotas e respingos invertidos viram ondas ambient etéreas — experimente especialmente no **Grupo D**!'
            ]
          },
          { type: 'h3', text: '4. Espaço e profundidade com Reverb, Delay ou Chorus (botão FX)' },
          {
            type: 'ol',
            items: [
              {
                text: 'Pressione `FX` → escolha `REVERB` (ou `DELAY` / `CHORUS`) com `−` / `+`.',
                subitems: [
                  '`KNOB X` (Length): médio a alto (cria um amplo espaço de caverna/oceano).',
                  '`KNOB Y` (Color): gire um pouco para a esquerda (“mais escuro”) — reduz o chiado agudo e deixa o reverb aveludado!'
                ]
              },
              '**Quantidade de FX por grupo:** Pressione `A`, `B`, `C` ou `D`, segure `FADER` e toque no pad `FX` → suba o fader. *Exemplo:* bastante reverb/delay nas gotas (A), menos no riacho (C).'
            ]
          },
          { type: 'h3', text: '5. Suavizar chiado agudo (Filtro passa-baixa no Fader)' },
          {
            type: 'ul',
            items: [
              'A água tem muitas frequências altas. Escolha um grupo (ex.: **C**) → segure `FADER` e toque no pad `LPF` (filtro passa-baixa).',
              'Abaixe um pouco o fader: o chiado vira um timbre **subaquático / ambient** quente. Subindo devagar ao tocar, o som “emerge” lindamente!'
            ]
          },
          { type: 'h3', text: '6. Deixar o próprio TouchMe ainda melhor' },
          {
            type: 'ul',
            items: [
              '**Escala pentatônica:** Na traseira do TouchMe, ajuste os anéis `SCALE` para **Pentatônica** (5 notas harmônicas — nunca soa desafinado!).',
              {
                text: '**Ajuste fino no Chrome** ([settings.playtronica.com/#/touchme](https://settings.playtronica.com/#/touchme)):',
                subitems: [
                  '**Ativar Humanize:** Varia levemente a intensidade de cada nota (em vez de 127 fixo) → gotas e ondas muito mais vivas!',
                  '**Limitar Custom Range:** Ex.: de `C3` a `C5` (2 oitavas em vez de 3); `C6` costuma soar fino demais em água.',
                  '**Ajustar Sensitivity:** Ao usar água real (tigela + garra jacaré) como sensor, ela conduz muito bem — reduza um pouco a sensibilidade para transições suaves.'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'step-7',
        number: '07',
        title: 'Cola rápida (principais atalhos do EP-133 K.O. II)',
        blocks: [
          {
            type: 'table',
            headers: ['Ação', 'Atalho no EP-133'],
            rows: [
              ['Trocar projeto (`1`–`9`, `6`–`9` vazios)', 'Segurar `MAIN` + número `1`–`9` (~1 s)'],
              ['Salvar / duplicar cena atual', '`SHIFT` + `MAIN` (*Commit*)'],
              ['Tocar som em várias alturas', 'Grupo `A` / `B` / `C` / `D` → Pad → `KEYS`'],
              ['Mudar oitava no modo `KEYS`', 'Segurar `KEYS` + `−` / `+`'],
              ['Tônica / escala no modo `KEYS`', 'Segurar `KEYS` + `KNOB X` / `KNOB Y`'],
              ['Abrir Play-Mode / Envelope / Reverse', 'Tocar pad → `SHIFT` + `SOUND` → `−` / `+`'],
              ['Ajuste fino nos knobs', 'Segurar `SHIFT` + `KNOB X` / `KNOB Y`'],
              ['Escolher efeito (Reverb / Delay / Chorus)', '`FX` → `−` / `+`'],
              ['Atribuir fader (Volume / Filtro / FX)', 'Segurar `FADER` + pad (`LVL`, `LPF`, `FX`, …)'],
              ['Menu de sistema (MIDI `110`, USB-Rec `510`, USB-Mon `511`)', '`SHIFT` + `ERASE` → número → `ENTER`'],
              ['Voltar à tela inicial', '`MAIN`']
            ]
          }
        ]
      }
    ]
  },

  nl: {
    title: 'Handleiding: EP-133 K.O. II + Playtronica TouchMe',
    shortNote:
      'Deze handleiding geldt voor de **Teenage Engineering EP-133 K.O. II** met de **Playtronica TouchMe** en deze **TouchMe → EP-133 web-app** (MIDI Bridge + Sample Slicer). Alle toetscombinaties komen uit het officiële Teenage Engineering-handboek (incl. OS 2.5+) en de Playtronica-documentatie.',
    overview: {
      title: 'Overzicht: Jouw doel-setup',
      items: [
        '**1 eigen project** op de EP-133 (automatisch opgeslagen, altijd direct oproepbaar).',
        '**4 eigen samples** (korte & lange watergeluiden) verdeeld over groepen **A, B, C en D**.',
        '**Elke sample in verschillende toonhoogtes** speelbaar via alle 12 pads én via **TouchMe**.',
        '**Organische, zachte klank** met envelopes, low-pass filter, reverse en reverb.'
      ]
    },
    sections: [
      {
        id: 'step-1',
        number: '01',
        title: 'Eigen leeg project aanmaken & opslaan',
        blocks: [
          {
            type: 'p',
            text: 'De EP-133 heeft **9 projecten** (`1`–`9`). Af fabriek zijn `1`–`5` demo’s en **`6`–`9` leeg**.'
          },
          {
            type: 'ol',
            items: [
              'Druk op `MAIN` voor het startscherm.',
              'Houd `MAIN` ingedrukt: het actieve project knippert op cijferpads `1`–`9`.',
              'Houd tegelijk een leeg cijferpad (bijv. `6`) ca. **1 seconde ingedrukt** tot de EP-133 overschakelt.',
              'Laat beide knoppen los — je werkt nu in je eigen project.'
            ]
          },
          { type: 'h3', text: 'Hoe werkt opslaan?' },
          {
            type: 'ul',
            items: [
              '**Automatisch opslaan:** De EP-133 slaat **elke wijziging** (samples, volumes, filters, effecten, patterns) **direct automatisch** op. Er is geen aparte Save-knop.',
              '**Tussenstand bewaren (`COMMIT`):** Wil je een goede versie van je patterns vastzetten, druk op `SHIFT` + `MAIN`. Dit kopieert je huidige stand naar de volgende scène.',
              '**Veiligheidsback-up (aanbevolen):** Verbind de EP-133 via USB-C met Chrome, open [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) (`EP Tool ↗`) en maak af en toe een back-up onder **Backup / Restore**.'
            ]
          }
        ]
      },
      {
        id: 'step-2',
        number: '02',
        title: 'De 4 water-samples voorbereiden (Sample Slicer)',
        blocks: [
          {
            type: 'p',
            text: 'Bereid je samples eerst voor in tab **02 Sample Slicer**:'
          },
          {
            type: 'table',
            headers: ['Groep', 'Aanbevolen sample-type', 'Lengte', 'Aanbevolen Slicer-instellingen'],
            rows: [
              [
                '**A**',
                'Korte, heldere **waterdruppel / “plop”**',
                '0,2 – 0,8 s',
                'Modus *One-Shot*, Fade-In `3 ms`, Fade-Out `25 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**B**',
                'Middellang **geklater / spatgeluid**',
                '1,0 – 2,5 s',
                'Modus *Phrase*, Fade-In `20 ms`, Fade-Out `80 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**C**',
                'Lang, rustig **beekgeruis / klanktapijt**',
                '3,0 – 8,0 s',
                'Modus *Phrase*, Fade-In `60 ms`, Fade-Out `200 ms`, Norm. `-0.3 dB`, Mono'
              ],
              [
                '**D**',
                '**Speciaal geluid** (diep geborrel, onderwatertoon of glas)',
                '1,5 – 4,0 s',
                'Modus *Phrase*, Fade-In `30 ms`, Fade-Out `150 ms`, Norm. `-0.3 dB`, Mono'
              ]
            ]
          },
          {
            type: 'callout',
            label: 'Tip',
            text: '**Mono** bespaart 50% geheugen op de EP-133 en biedt vanaf OS 2.5 tot **40 seconden** per sample (Stereo: 20 s). Met de stereo-reverb van de EP-133 klinkt een mono-bron superstrak en helder.'
          }
        ]
      },
      {
        id: 'step-3',
        number: '03',
        title: 'De 4 samples op groep A, B, C en D laden',
        blocks: [
          { type: 'p', text: 'Je hebt twee manieren — kies wat het prettigst werkt:' },
          { type: 'h3', text: 'Route A: Direct via USB-Audio Live-Send (EP-133 OS 2.5+, zonder download)' },
          {
            type: 'ol',
            items: [
              'Sluit de EP-133 via **USB-C** aan op smartphone of laptop.',
              'Activeer USB-audio eenmalig op de EP-133: `SHIFT` + `ERASE` → kies `510` (`smp.usb.rec`) (optioneel `511` `smp.usb.mon` om mee te luisteren).',
              'Druk op `SAMPLE` → druk op `+` tot het display `USB` als opnamebron toont.',
              'Druk op groep `A` → tik op **“Selectie via USB verzenden”** (3s stille aftelling) → houd tijdens het aftellen **Pad `1`** ingedrukt tot de sample klaar is.',
              {
                text: 'Herhaal hetzelfde voor:',
                subitems: [
                  'Groep `B` → **Pad `1`** (Sample 2)',
                  'Groep `C` → **Pad `1`** (Sample 3)',
                  'Groep `D` → **Pad `1`** (Sample 4)'
                ]
              },
              'Verlaat Sample-modus met `MAIN`.'
            ]
          },
          { type: 'h3', text: 'Route B: Via de Teenage Engineering EP Sample Tool (WAV-bestanden)' },
          {
            type: 'ol',
            items: [
              'Exporteer je 4 fragmenten als `.wav` (`46875 Hz`).',
              'Open de officiële [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) in Chrome via `EP Tool ↗` en sleep de 4 WAV-bestanden naar vrije slots (noteer de 3-cijferige nummers, bijv. `701`, `702`, `703`, `704`).',
              {
                text: 'Toewijzen op de EP-133:',
                subitems: [
                  'Groep `A` → `SOUND` → tik **Pad `1`** → houd `SOUND` ingedrukt en typ `7` `0` `1` → `ENTER`.',
                  'Herhaal voor groep `B` (`702`), `C` (`703`) en `D` (`704`).'
                ]
              },
              'Druk op `MAIN` om terug te keren naar het startscherm.'
            ]
          }
        ]
      },
      {
        id: 'step-4',
        number: '04',
        title: 'Elke sample op alle toetsen in verschillende toonhoogtes spelen (KEYS)',
        blocks: [
          { type: 'p', text: 'Dit is de meest voorkomende valkuil op de EP-133:' },
          {
            type: 'ul',
            items: [
              '**Zonder `KEYS`-modus (`MAIN`):** Elk van de 12 pads speelt een *andere* sample (Pad 1–12).',
              '**Met `KEYS`-modus (`KEYS`):** De **ene** gekozen sample wordt automatisch in **verschillende toonhoogtes over alle 12 pads** (en alle 128 MIDI-noten!) verdeeld.'
            ]
          },
          { type: 'h3', text: 'Zo schakel je het in' },
          {
            type: 'ol',
            items: [
              'Druk op `MAIN`.',
              'Druk op groep `A` en tik kort op **Pad `1`** (je 1e water-sample).',
              'Druk op `KEYS` (de toets licht op).',
              'Nu spelen alle 12 pads jouw sample A op verschillende toonhoogtes!'
            ]
          },
          { type: 'h3', text: 'Toonladder, grondtoon & octaaf instellen in KEYS-modus' },
          {
            type: 'ul',
            items: [
              '`KEYS` ingedrukt houden + `−` / `+`: octaaf lager / hoger.',
              '`KEYS` ingedrukt houden + `KNOB X` (oranje): grondtoon (Key) kiezen.',
              '`KEYS` ingedrukt houden + `KNOB Y` (grijs): toonladder (Scale) kiezen — bijv. Pentatonisch of Chromatisch (`12T`).'
            ]
          },
          { type: 'h3', text: 'Live wisselen tussen A, B, C en D' },
          {
            type: 'p',
            text: 'Tik eenvoudig op `A`, `B`, `C` of `D` (en zo nodig kort op **Pad `1`**) — de EP-133 blijft speelklaar voor de volgende watersample op alle toonhoogtes.'
          }
        ]
      },
      {
        id: 'step-5',
        number: '05',
        title: 'Aansturing met Playtronica TouchMe (incl. alle 4 groepen)',
        blocks: [
          { type: 'h3', text: 'Basis MIDI-setup (eenmalig)' },
          {
            type: 'ol',
            items: [
              '**Op de EP-133:** `SHIFT` + `ERASE` (systeemmenu) → kies MIDI-kanaal `110` (`mid.chn.all`, alle kanalen) of `111` (`mid.chn.ch.1`) → bevestig met `ENTER` → druk op `MAIN`.',
              {
                text: '**In deze app (tab `01 MIDI Bridge`):**',
                subitems: [
                  '**INPUT:** `TouchMe`',
                  '**OUTPUT:** `EP-133`',
                  '**Doelkanaal:** `Origineel` (of `Kanaal 1`)',
                  '**Octaaf:** Begin met `−1` (belangrijke tip: de TouchMe stuurt standaard erg hoog, `C3`–`C6`, MIDI `48–84`. Met `−1` klinken noten veel voller en muzikaler op de EP-133!).'
                ]
              }
            ]
          },
          { type: 'h3', text: 'Speelwijze 1 (Aanbevolen): Eén geluid over alle toonhoogtes (KEYS AAN)' },
          {
            type: 'ul',
            items: [
              'Zet `KEYS` aan op de EP-133.',
              'De **TouchMe** speelt de actieve sample (bijv. groep `A`, Pad `1`) vloeiend door alle toonhoogtes — hoe steviger of natter het contact, hoe hoger de toon.',
              'Met één hand schakel je via `A`, `B`, `C` of `D` live tussen je 4 watergeluiden.'
            ]
          },
          { type: 'h3', text: 'Speelwijze 2 (Geheime tip!): Alle 4 groepen zonder schakelen (KEYS UIT)' },
          {
            type: 'p',
            text: 'Wil je dat **één TouchMe-aanraking op basis van intensiteit automatisch groepen A, B, C en D aanspreekt**, gebruik dan deze officiële MIDI-indeling in `MAIN`-modus (`KEYS` UIT):'
          },
          {
            type: 'table',
            headers: ['MIDI-noten', 'Doel op de EP-133 (bij KEYS UIT)'],
            rows: [
              ['`36 – 47`', '**Groep A** (alle 12 pads)'],
              ['`48 – 59`', '**Groep B** (alle 12 pads)'],
              ['`60 – 71`', '**Groep C** (alle 12 pads)'],
              ['`72 – 83`', '**Groep D** (alle 12 pads)']
            ]
          },
          { type: 'p', text: '**Zo stel je deze multi-zone-truc in:**' },
          {
            type: 'ol',
            items: [
              'Zet in de **MIDI Bridge** het octaaf op `−1` (TouchMe dekt dan `36–72` i.p.v. `48–84`, of `0` voor `48–84`).',
              'Plaats in **Groep A** Sample 1 op meerdere pads (bijv. 1–6) en stem ze via `SOUND` → Pitch licht verschillend (bijv. `-4`, `-2`, `0`, `+2`, `+5`, `+7`).',
              'Doe hetzelfde in **Groep B** (Sample 2), **Groep C** (Sample 3) en **Groep D** (Sample 4).',
              'Zet `KEYS` UIT (`MAIN`-modus).',
              '**Resultaat:** Zachte aanraking speelt diepe klanken in **Groep A**, middelmatige verplaatst naar **B** en **C**, sterk contact (of water in!) triggert **Groep D** — **alle 4 reageren zonder om te schakelen!**'
            ]
          },
          {
            type: 'callout',
            label: 'Bonus-idee (Live-Looping)',
            text: 'Neem in `KEYS`-modus eerst een lang watertapijt uit **Groep C** op als loop (`RECORD` + `PLAY`), laat die doorlopen en schakel naar **Groep A** (druppels) om met de **TouchMe** live melodieën eroverheen te spelen!'
          }
        ]
      },
      {
        id: 'step-6',
        number: '06',
        title: '6 Sound-Design-trucs voor prachtige watergeluiden',
        blocks: [
          {
            type: 'p',
            text: 'Ruwe wateropnamen klinken vaak wat ruisend of abrupt. Met deze 6 ingrepen op EP-133 en TouchMe veranderen ze in warme, magische klankwerelden:'
          },
          { type: 'h3', text: '1. Play-Mode afstemmen op korte vs. lange samples (SHIFT + SOUND)' },
          { type: 'p', text: 'Kies je pad → druk `SHIFT` + `SOUND` → eerste pagina `SND`:' },
          {
            type: 'ul',
            items: [
              '**Korte druppels (Groep A):** `ONE` (One-Shot) → elke druppel klinkt helemaal uit, ook bij een heel korte aanraking.',
              '**Lange tapijten (Groep B / C / D):** `KEY` (Gate) of `LEG` (Legato) → klinkt zolang je aanraakt, en `LEG` laat toonwisselingen vloeiender glijden.'
            ]
          },
          { type: 'h3', text: '2. Zachte envelope tegen tikken (SHIFT + SOUND → + tot ENV)' },
          { type: 'p', text: 'De **belangrijkste truc voor organische klanken**:' },
          {
            type: 'ul',
            items: [
              '`KNOB X` (Attack): iets naar rechts draaien → het water fadet zacht in zonder tik.',
              '`KNOB Y` (Release): flink naar rechts draaien → bij loslaten sterft het water zacht weg in plaats van abrupt te stoppen!',
              '*Tip:* houd `SHIFT` ingedrukt tijdens het draaien voor extra fijne afstelling.'
            ]
          },
          { type: 'h3', text: '3. Magische achterwaartse golven (SHIFT + SOUND → + tot TIM, OS 2.5+)' },
          {
            type: 'ul',
            items: [
              'Zet op pagina `TIM` de `KNOB X` op `REV` (Reverse).',
              'Achterstevoren gespeelde druppels en spatten klinken als dromerige ambient-golven — probeer dit vooral op **Groep D**!'
            ]
          },
          { type: 'h3', text: '4. Ruimte & diepte met Reverb, Delay of Chorus (FX-knop)' },
          {
            type: 'ol',
            items: [
              {
                text: 'Druk op `FX` → kies met `−` / `+` voor `REVERB` (of `DELAY` / `CHORUS`).',
                subitems: [
                  '`KNOB X` (Length): middel tot hoog (geeft een wijde grot-/oceaanruimte).',
                  '`KNOB Y` (Color): licht naar links (“donkerder”) — haalt scherp gesis weg en maakt de galm fluweelzacht!'
                ]
              },
              '**FX-aandeel per groep:** Kies `A`, `B`, `C` of `D`, houd `FADER` ingedrukt en tik op het `FX`-pad → schuif de fader omhoog. *Voorbeeld:* veel galm op druppels (A), iets minder op beekgeruis (C).'
            ]
          },
          { type: 'h3', text: '5. Scherp gesis verzachten (Low-Pass-filter op Fader)' },
          {
            type: 'ul',
            items: [
              'Water bevat veel hoog frequentie-gesis. Kies een groep (bijv. **C**) → houd `FADER` ingedrukt en tik op het `LPF`-pad (Low-Pass-filter).',
              'Trek de fader iets omlaag: het felle ruisen wordt een warme **onderwater-/ambientklank**. Langzaam opschuiven tijdens het spelen laat het geluid prachtig “opduiken”!'
            ]
          },
          { type: 'h3', text: '6. De TouchMe zelf verfijnen' },
          {
            type: 'ul',
            items: [
              '**Pentatonische toonladder:** Zet op de achterkant van de TouchMe de `SCALE`-ringen op **Pentatonisch** (5 harmonieuze tonen — klinkt nooit vals!).',
              {
                text: '**Fijnregeling in Chrome** ([settings.playtronica.com/#/touchme](https://settings.playtronica.com/#/touchme)):',
                subitems: [
                  '**Humanize aanzetten:** Varieert het volume per noot licht (i.p.v. strak 127) → druppels en golven klinken veel levendiger!',
                  '**Custom Range beperken:** Bijv. `C3` tot `C5` (2 octaven i.p.v. 3); `C6` klinkt bij water vaak te dun.',
                  '**Sensitivity aanpassen:** Gebruik je echt water (schaal + krokodillenklem) als sensor, dan geleidt water sterk — zet de gevoeligheid zo nodig iets lager voor vloeiende overgangen.'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'step-7',
        number: '07',
        title: 'Snel-spiekbrief (belangrijkste toetsen op de EP-133 K.O. II)',
        blocks: [
          {
            type: 'table',
            headers: ['Actie', 'Toetscombinatie op de EP-133'],
            rows: [
              ['Project wisselen (`1`–`9`, `6`–`9` leeg)', '`MAIN` houden + cijfer `1`–`9` (ca. 1 s)'],
              ['Huidige scène bewaren / kopiëren', '`SHIFT` + `MAIN` (*Commit*)'],
              ['Geluid op verschillende toonhoogtes spelen', 'Groep `A` / `B` / `C` / `D` → Pad → `KEYS`'],
              ['Octaaf wijzigen in `KEYS`-modus', '`KEYS` houden + `−` / `+`'],
              ['Grondtoon / toonladder in `KEYS`-modus', '`KEYS` houden + `KNOB X` / `KNOB Y`'],
              ['Play-Mode / Envelope / Reverse openen', 'Pad aantikken → `SHIFT` + `SOUND` → `−` / `+`'],
              ['Fijnregeling op draaiknoppen', '`SHIFT` houden + `KNOB X` / `KNOB Y`'],
              ['Effect kiezen (Reverb / Delay / Chorus)', '`FX` → `−` / `+`'],
              ['Fader op Volume / Filter / FX zetten', '`FADER` houden + pad (`LVL`, `LPF`, `FX`, …)'],
              ['Systeemmenu (MIDI `110`, USB-Rec `510`, USB-Mon `511`)', '`SHIFT` + `ERASE` → nummer → `ENTER`'],
              ['Terug naar hoofdscherm', '`MAIN`']
            ]
          }
        ]
      }
    ]
  },

  ja: {
    title: 'ガイド：EP-133 K.O. II + Playtronica TouchMe',
    shortNote:
      'このガイドは **Teenage Engineering EP-133 K.O. II** と **Playtronica TouchMe**、および本アプリ **TouchMe → EP-133 Web App**（MIDIブリッジ + サンプルスライサー）向けです。すべての操作は Teenage Engineering 公式マニュアル（OS 2.5以降対応）および Playtronica 公式ドキュメントに基づいています。',
    overview: {
      title: '概要：目指すセットアップ',
      items: [
        'EP-133上に **専用プロジェクトを1つ** 作成（自動保存・いつでも呼び出し可能）。',
        '**4つのオリジナルサンプル**（短い水音・長い水音）をグループ **A・B・C・D** に配置。',
        '**各サンプルを音程変化させて** 全12パッドおよび **TouchMe** で演奏。',
        'エンベロープ、ローパスフィルター、リバース、リバーブで **有機的で柔らかな響き** に仕上げる。'
      ]
    },
    sections: [
      {
        id: 'step-1',
        number: '01',
        title: '新しい空プロジェクトを作成・保存する',
        blocks: [
          {
            type: 'p',
            text: 'EP-133には **9つのプロジェクト**（`1`〜`9`）があります。出荷時は `1`〜`5` がデモ、**`6`〜`9` が空** です。'
          },
          {
            type: 'ol',
            items: [
              '`MAIN` を押してメイン画面に戻ります。',
              '`MAIN` を押し続けると、現在のプロジェクト番号が数字パッド `1`〜`9` 上で点滅します。',
              'そのまま空いている数字パッド（例：`6`）を **約1秒長押し** し、プロジェクトが切り替わるのを待ちます。',
              '両方のボタンを離せば、自分専用のプロジェクトに入ります。'
            ]
          },
          { type: 'h3', text: '保存のしくみ' },
          {
            type: 'ul',
            items: [
              '**自動保存：** EP-133はすべての変更（サンプル、音量、フィルター、FX、パターン）を **即座に自動保存** します。専用の「Save」ボタンはありません。',
              '**シーンとして記録（`COMMIT`）：** 良いパターンができたら `SHIFT` + `MAIN` を押すと、現在の状態が次のシーンにコピーされます。',
              '**バックアップ（推奨）：** EP-133をUSB-CでChromeに接続し、`EP Tool ↗` から [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) を開いて **Backup / Restore** で定期的に保存しておくと安心です。'
            ]
          }
        ]
      },
      {
        id: 'step-2',
        number: '02',
        title: '4つの水サンプルを最適化する（サンプルスライサー）',
        blocks: [
          {
            type: 'p',
            text: 'EP-133へ送る前に、本アプリの **02 Sample Slicer** タブで4素材を整えます：'
          },
          {
            type: 'table',
            headers: ['グループ', 'おすすめサンプル種別', '長さ', 'おすすめスライサー設定'],
            rows: [
              [
                '**A**',
                '短くクリアな **水滴 / 「ポチャン」**',
                '0.2 – 0.8秒',
                '*One-Shot* モード、Fade-In `3 ms`、Fade-Out `25 ms`、Norm. `-0.3 dB`、モノラル'
              ],
              [
                '**B**',
                '中くらいの **水しぶき / 波の跳ね**',
                '1.0 – 2.5秒',
                '*Phrase* モード、Fade-In `20 ms`、Fade-Out `80 ms`、Norm. `-0.3 dB`、モノラル'
              ],
              [
                '**C**',
                '長く穏やかな **せせらぎ / 水の持続音**',
                '3.0 – 8.0秒',
                '*Phrase* モード、Fade-In `60 ms`、Fade-Out `200 ms`、Norm. `-0.3 dB`、モノラル'
              ],
              [
                '**D**',
                '**スペシャル音**（低い泡、水中音、ガラス音など）',
                '1.5 – 4.0秒',
                '*Phrase* モード、Fade-In `30 ms`、Fade-Out `150 ms`、Norm. `-0.3 dB`、モノラル'
              ]
            ]
          },
          {
            type: 'callout',
            label: 'ヒント',
            text: '**モノラル** にするとEP-133のメモリを50%節約でき、OS 2.5以降では1サンプル最大 **40秒** まで対応します（ステレオは20秒）。EP-133側のステレオリバーブと組み合わせる水音素材として、モノラルは非常にスッキリ響きます。'
          }
        ]
      },
      {
        id: 'step-3',
        number: '03',
        title: 'グループ A・B・C・D へ4サンプルを読み込む',
        blocks: [
          { type: 'p', text: '2つの方法があります。やりやすい方を選んでください：' },
          { type: 'h3', text: '方法A：USB-Audio ライブ送信（EP-133 OS 2.5以降・ファイル保存不要）' },
          {
            type: 'ol',
            items: [
              'EP-133を **USB-C** でスマホまたはPCに接続します。',
              '初回のみEP-133でUSBオーディオを有効化：`SHIFT` + `ERASE` → `510`（`smp.usb.rec`）を選択（試聴するなら `511` `smp.usb.mon`）。',
              'EP-133で `SAMPLE` を押し、画面に `USB` が表示されるまで `+` を押します。',
              'グループ `A` を押し、本アプリで **「選択範囲をUSB送信」**（3秒無音カウントダウン）をタップ → カウントダウン中にEP-133の **Pad `1`** をサンプル終了まで押し続けます。',
              {
                text: '同じ手順で残りも録音します：',
                subitems: [
                  'グループ `B` → **Pad `1`**（サンプル2）',
                  'グループ `C` → **Pad `1`**（サンプル3）',
                  'グループ `D` → **Pad `1`**（サンプル4）'
                ]
              },
              '`MAIN` を押してサンプルモードを終了します。'
            ]
          },
          { type: 'h3', text: '方法B：Teenage Engineering EP Sample Tool（WAVファイル）' },
          {
            type: 'ol',
            items: [
              '本アプリで4つの範囲を `.wav`（`46875 Hz`）で書き出します。',
              '`EP Tool ↗` からChromeで [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) を開き、4つのWAVを空きスロットへドラッグ＆ドロップ（例：`701`・`702`・`703`・`704` の3桁番号をメモ）。',
              {
                text: 'EP-133で割り当て：',
                subitems: [
                  'グループ `A` → `SOUND` → **Pad `1`** をタップ → `SOUND` を押しながら `7` `0` `1` を入力 → `ENTER`。',
                  '同様にグループ `B`（`702`）、`C`（`703`）、`D`（`704`）も割り当てます。'
                ]
              },
              '`MAIN` でメイン画面に戻ります。'
            ]
          }
        ]
      },
      {
        id: 'step-4',
        number: '04',
        title: '全パッドで音程をつけて演奏する（KEYSモード）',
        blocks: [
          { type: 'p', text: 'EP-133で最もつまずきやすいポイントです：' },
          {
            type: 'ul',
            items: [
              '**`KEYS` オフ（`MAIN`）：** 12個のパッドがそれぞれ *別の* サンプル（Pad 1〜12）を鳴らします。',
              '**`KEYS` オン（`KEYS`）：** 選んだ **1つの** サンプルが **全12パッド（および全128 MIDIノート）に音程付きで自動配置** されます。'
            ]
          },
          { type: 'h3', text: '有効にする手順' },
          {
            type: 'ol',
            items: [
              '`MAIN` を押します。',
              'グループ `A` を押し、**Pad `1`**（1つ目の水サンプル）を軽くタップします。',
              '`KEYS` を押します（ボタンが点灯）。',
              'これで全12パッドがサンプルAを様々な音程で演奏します！'
            ]
          },
          { type: 'h3', text: 'KEYSモードでの音階・ルート音・オクターブ設定' },
          {
            type: 'ul',
            items: [
              '`KEYS` を押しながら `−` / `+`：オクターブを下げる / 上げる。',
              '`KEYS` を押しながら `KNOB X`（オレンジ）：ルート音（Key）を選択。',
              '`KEYS` を押しながら `KNOB Y`（グレー）：スケールを選択（ペンタトニックやクロマチック `12T` など）。'
            ]
          },
          { type: 'h3', text: '演奏中に A・B・C・D を切り替える' },
          {
            type: 'p',
            text: '`A`・`B`・`C`・`D` を押すだけ（必要なら軽く **Pad `1`** をタップ）で、次の水サンプルをすぐに全音程で演奏できます。'
          }
        ]
      },
      {
        id: 'step-5',
        number: '05',
        title: 'Playtronica TouchMe で演奏する（4グループ同時対応も）',
        blocks: [
          { type: 'h3', text: '初回MIDI設定' },
          {
            type: 'ol',
            items: [
              '**EP-133側：** `SHIFT` + `ERASE`（システムメニュー）→ MIDIチャンネル `110`（`mid.chn.all` 全チャンネル受信）または `111`（`mid.chn.ch.1`）を選択 → `ENTER` → `MAIN`。',
              {
                text: '**本アプリ側（`01 MIDI Bridge` タブ）：**',
                subitems: [
                  '**INPUT：** `TouchMe`',
                  '**OUTPUT：** `EP-133`',
                  '**送信チャンネル：** `オリジナル`（または `チャンネル 1`）',
                  '**オクターブ：** まず `−1` に設定（重要：TouchMeは初期設定で `C3`〜`C6`、MIDI `48–84` と高めです。`−1` に下げるとEP-133でずっと豊かで音楽的に鳴ります！）。'
                ]
              }
            ]
          },
          { type: 'h3', text: '奏法1（おすすめ）：1つの音を全音程で弾く（KEYS オン）' },
          {
            type: 'ul',
            items: [
              'EP-133の `KEYS` をオンにします。',
              '**TouchMe** が選択中のサンプル（例：グループ `A`、Pad `1`）を滑らかに音程変化させて演奏します（接触が強い・濡れているほど高音に）。',
              '片手で `A`・`B`・`C`・`D` を押せば、4種類の水音をリアルタイムに切り替えられます。'
            ]
          },
          { type: 'h3', text: '奏法2（裏ワザ！）：切り替えなしで全4グループを鳴らす（KEYS オフ）' },
          {
            type: 'p',
            text: '**TouchMeの触れ方の強弱だけでグループ A・B・C・D を自動移行させたい** 場合は、通常の `MAIN` モード（`KEYS` オフ）の公式MIDI割り当てを使います：'
          },
          {
            type: 'table',
            headers: ['MIDIノート', 'EP-133の反応先（KEYS オフ時）'],
            rows: [
              ['`36 – 47`', '**グループ A**（全12パッド）'],
              ['`48 – 59`', '**グループ B**（全12パッド）'],
              ['`60 – 71`', '**グループ C**（全12パッド）'],
              ['`72 – 83`', '**グループ D**（全12パッド）']
            ]
          },
          { type: 'p', text: '**マルチゾーン設定の手順：**' },
          {
            type: 'ol',
            items: [
              '**MIDI Bridge** のオクターブを `−1` に設定（`48–84` が `36–72` になり、または `0` で `48–84` をカバー）。',
              '**グループ A** の複数パッド（例：Pad 1〜6）にサンプル1を置き、`SOUND` → Pitch で少しずつ音程を変えます（例：`-4`, `-2`, `0`, `+2`, `+5`, `+7`）。',
              '同様に **グループ B**（サンプル2）、**C**（サンプル3）、**D**（サンプル4）を設定します。',
              '`KEYS` をオフにします（`MAIN` モード）。',
              '**結果：** 軽いタッチで **A** の低音、中くらいで **B**・**C**、強い接触（または水に浸す！）で **D** の明るい音が鳴り、**切り替えなしで4音がシームレスに反応します！**'
            ]
          },
          {
            type: 'callout',
            label: 'ボーナスアイデア（ライブルーピング）',
            text: '`KEYS` モードで先に **グループ C** の長いせせらぎをループ録音（`RECORD` + `PLAY`）して流しっぱなしにし、**グループ A**（水滴）へ切り替えて **TouchMe** で水滴メロディを重ねると最高です！'
          }
        ]
      },
      {
        id: 'step-6',
        number: '06',
        title: '水音を美しく仕上げる6つのサウンドデザイン技',
        blocks: [
          {
            type: 'p',
            text: '生の水音はザラついたり途切れがちです。EP-133とTouchMeの6つの調整で、温かく幻想的な音世界に変身します：'
          },
          { type: 'h3', text: '1. 短い音・長い音に合うプレイモード（SHIFT + SOUND）' },
          { type: 'p', text: 'パッドを選択 → `SHIFT` + `SOUND` → 最初のページ `SND`：' },
          {
            type: 'ul',
            items: [
              '**短い水滴（グループA）：** `ONE`（ワンショット）→ TouchMeに一瞬触れるだけで最後まで綺麗に鳴り切ります。',
              '**長い水の持続音（グループB/C/D）：** `KEY`（ゲート）または `LEG`（レガート）→ 触れている間だけ鳴り、`LEG` は音程変化が滑らかに繋がります。'
            ]
          },
          { type: 'h3', text: '2. クリックを防ぐ柔らかいエンベロープ（SHIFT + SOUND → + で ENV）' },
          { type: 'p', text: '**有機的な音にする最重要テクニック** です：' },
          {
            type: 'ul',
            items: [
              '`KNOB X`（Attack）：少し右に回す → 立ち上がりが柔らかくなりプチッという衝撃を防ぎます。',
              '`KNOB Y`（Release）：しっかり右に回す → TouchMeから手を離したときに水音がふんわり消えていきます！',
              '*ヒント：* `SHIFT` を押しながら回すと微調整できます。'
            ]
          },
          { type: 'h3', text: '3. 幻想的な逆再生ウェーブ（SHIFT + SOUND → + で TIM、OS 2.5+）' },
          {
            type: 'ul',
            items: [
              '`TIM` ページで `KNOB X` を `REV`（リバース）に設定します。',
              '水滴やしぶきを逆再生すると、夢見心地なアンビエントの波になります！特に **グループ D** におすすめです。'
            ]
          },
          { type: 'h3', text: '4. リバーブ・ディレイ・コーラスで空間を広げる（FXボタン）' },
          {
            type: 'ol',
            items: [
              {
                text: '`FX` を押し、`−` / `+` で `REVERB`（または `DELAY` / `CHORUS`）を選択します。',
                subitems: [
                  '`KNOB X`（Length）：中〜高め（洞窟や海のような広い残響に）。',
                  '`KNOB Y`（Color）：少し左（暗め）に回す — 水の耳障りな高域ノイズを抑え、ベルベットのように柔らかな残響にします！'
                ]
              },
              '**グループごとのFX量：** `A`〜`D` を選び、`FADER` を押しながら `FX` パッドを選択 → フェーダーを上げます。*例：* 水滴（A）は深め、せせらぎ（C）は控えめにすると濁りません。'
            ]
          },
          { type: 'h3', text: '5. 耳障りなノイズを丸くする（フェーダーのローパスフィルター）' },
          {
            type: 'ul',
            items: [
              '水音には高域のシャーという成分が多く含まれます。グループ（例：**C**）を選び、`FADER` を押しながら `LPF` パッドをタップします。',
              'フェーダーを少し下げると、温かな **水中アンビエント** に変化。演奏中にゆっくり上げると水面へ浮かび上がるような演出ができます！'
            ]
          },
          { type: 'h3', text: '6. TouchMe本体のチューニング' },
          {
            type: 'ul',
            items: [
              '**ペンタトニック音階を選ぶ：** TouchMe背面の `SCALE` リングを **ペンタトニック** に設定（5音の調和音階で、どう触れても外れません！）。',
              {
                text: '**Chromeで詳細設定**（[settings.playtronica.com/#/touchme](https://settings.playtronica.com/#/touchme)）：',
                subitems: [
                  '**Humanize をオン：** 音ごとの強弱に自然な揺らぎが生まれ（固定127ではなくなり）、水滴や波が生き生きします！',
                  '**Custom Range を絞る：** 例として `C3`〜`C5`（2オクターブ）に。`C6` 付近の高音は水音だと細くなりがちです。',
                  '**Sensitivity を調整：** 本物の水（ボウル＋ワニ口クリップ）をセンサーにする場合、水は導電性が高いため感度を少し下げると滑らかな強弱をつけやすくなります。'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'step-7',
        number: '07',
        title: 'クイック早見表（EP-133 K.O. II 主要ショートカット）',
        blocks: [
          {
            type: 'table',
            headers: ['操作', 'EP-133 ボタン組み合わせ'],
            rows: [
              ['プロジェクト切替（`1`〜`9`、`6`〜`9`は空）', '`MAIN` 長押し + 数字 `1`〜`9`（約1秒）'],
              ['現在のシーンを保存 / 複製', '`SHIFT` + `MAIN`（*Commit*）'],
              ['サウンドを音程付きで演奏', 'グループ `A` / `B` / `C` / `D` → パッド → `KEYS`'],
              ['`KEYS` モードでオクターブ変更', '`KEYS` 長押し + `−` / `+`'],
              ['`KEYS` モードでルート音 / 音階変更', '`KEYS` 長押し + `KNOB X` / `KNOB Y`'],
              ['プレイモード / エンベロープ / 逆再生', 'パッド選択 → `SHIFT` + `SOUND` → `−` / `+`'],
              ['ノブの微調整', '`SHIFT` 長押し + `KNOB X` / `KNOB Y`'],
              ['エフェクト選択（Reverb / Delay / Chorus）', '`FX` → `−` / `+`'],
              ['フェーダーに音量 / フィルター / FX を割当', '`FADER` 長押し + パッド（`LVL`, `LPF`, `FX` …）'],
              ['システムメニュー（MIDI `110`、USB録音 `510`、モニター `511`）', '`SHIFT` + `ERASE` → 番号入力 → `ENTER`'],
              ['メイン画面へ戻る', '`MAIN`']
            ]
          }
        ]
      }
    ]
  },

  ru: {
    title: 'Руководство: EP-133 K.O. II + Playtronica TouchMe',
    shortNote:
      'Это руководство описывает работу с **Teenage Engineering EP-133 K.O. II** в связке с **Playtronica TouchMe** и этим **веб-приложением TouchMe → EP-133** (MIDI-мост + Сэмпл-слайсер). Все сочетания клавиш соответствуют официальному руководству Teenage Engineering (включая OS 2.5+) и документации Playtronica.',
    overview: {
      title: 'Обзор: целевая настройка',
      items: [
        '**1 собственный проект** на EP-133 (сохраняется автоматически и доступен в любой момент).',
        '**4 собственных сэмпла** (короткие и длинные звуки воды), распределённых по группам **A, B, C и D**.',
        '**Каждый сэмпл звучит по разным нотам** на всех 12 пэдах и при игре через **TouchMe**.',
        '**Органичное, мягкое звучание** за счёт огибающей (Envelope), фильтра, реверса и реверберации.'
      ]
    },
    sections: [
      {
        id: 'step-1',
        number: '01',
        title: 'Создать и сохранить пустой проект',
        blocks: [
          {
            type: 'p',
            text: 'В EP-133 есть **9 проектов** (`1`–`9`). С завода проекты `1`–`5` заняты демо, а **`6`–`9` пустые**.'
          },
          {
            type: 'ol',
            items: [
              'Нажмите `MAIN`, чтобы вернуться на главный экран.',
              'Удерживайте `MAIN`: текущий активный проект начнёт мигать на цифровых пэдах `1`–`9`.',
              'Не отпуская `MAIN`, удерживайте свободный цифровой пэд (например, `6`) около **1 секунды**, пока EP-133 не переключится на новый проект.',
              'Отпустите обе кнопки — вы в своём собственном проекте.'
            ]
          },
          { type: 'h3', text: 'Как работает сохранение?' },
          {
            type: 'ul',
            items: [
              '**Автосохранение:** EP-133 **сразу и автоматически** сохраняет любое изменение (загруженные сэмплы, громкости, фильтры, эффекты, паттерны) прямо в памяти устройства. Отдельной кнопки «Save» нет.',
              '**Зафиксировать сцену (`COMMIT`):** Когда запишете удачный паттерн и захотите сохранить версию, нажмите `SHIFT` + `MAIN`. Текущее состояние скопируется в следующую сцену.',
              '**Резервная копия (рекомендуется):** Подключите EP-133 по USB-C к Chrome, откройте [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) (кнопка `EP Tool ↗`) и время от времени делайте бэкап в разделе **Backup / Restore**.'
            ]
          }
        ]
      },
      {
        id: 'step-2',
        number: '02',
        title: 'Подготовить 4 водных сэмпла (Сэмпл-слайсер)',
        blocks: [
          {
            type: 'p',
            text: 'Перед загрузкой на EP-133 подготовьте сэмплы в этом приложении на вкладке **02 Сэмпл-слайсер**:'
          },
          {
            type: 'table',
            headers: ['Группа', 'Рекомендуемый тип сэмпла', 'Длина', 'Рекомендуемые настройки слайсера'],
            rows: [
              [
                '**A**',
                'Короткая, чёткая **капля воды / «бульк»**',
                '0,2 – 0,8 с',
                'Режим *One-Shot*, Fade-In `3 ms`, Fade-Out `25 ms`, Норм. `-0.3 dB`, Моно'
              ],
              [
                '**B**',
                'Средний **всплеск / плеск волны**',
                '1,0 – 2,5 с',
                'Режим *Phrase*, Fade-In `20 ms`, Fade-Out `80 ms`, Норм. `-0.3 dB`, Моно'
              ],
              [
                '**C**',
                'Длинный, спокойный **шум ручья / водная текстура**',
                '3,0 – 8,0 с',
                'Режим *Phrase*, Fade-In `60 ms`, Fade-Out `200 ms`, Норм. `-0.3 dB`, Моно'
              ],
              [
                '**D**',
                '**Особый звук** (глубокое бульканье, подводный тон или звон стекла)',
                '1,5 – 4,0 с',
                'Режим *Phrase*, Fade-In `30 ms`, Fade-Out `150 ms`, Норм. `-0.3 dB`, Моно'
              ]
            ]
          },
          {
            type: 'callout',
            label: 'Совет',
            text: '**Моно** экономит 50% памяти EP-133 и начиная с OS 2.5 позволяет записывать до **40 секунд** на сэмпл (в стерео — 20 с). Для звуков воды с последующим стерео-ревербом на EP-133 моно-исходник звучит особенно чисто и собранно.'
          }
        ]
      },
      {
        id: 'step-3',
        number: '03',
        title: 'Загрузить 4 сэмпла в группы A, B, C и D',
        blocks: [
          { type: 'p', text: 'Есть два способа — выберите тот, который удобнее:' },
          { type: 'h3', text: 'Способ A: Прямая отправка по USB-Audio Live-Send (с OS 2.5, без скачивания файлов)' },
          {
            type: 'ol',
            items: [
              'Подключите EP-133 по **USB-C** к смартфону или ноутбуку.',
              'Один раз включите USB-аудио на EP-133: нажмите `SHIFT` + `ERASE` → выберите `510` (`smp.usb.rec`) (при желании `511` `smp.usb.mon` для прослушивания).',
              'На EP-133 нажмите `SAMPLE` → нажимайте `+`, пока на экране не появится источник `USB`.',
              'Нажмите группу `A` → в приложении нажмите **«Отправить выделение по USB»** (3-секундный беззвучный отсчёт) → во время отсчёта зажмите на EP-133 **Пэд `1`** и держите, пока сэмпл не проиграется до конца.',
              {
                text: 'Повторите то же самое для остальных групп:',
                subitems: [
                  'Группа `B` → **Пэд `1`** (Сэмпл 2)',
                  'Группа `C` → **Пэд `1`** (Сэмпл 3)',
                  'Группа `D` → **Пэд `1`** (Сэмпл 4)'
                ]
              },
              'Нажмите `MAIN`, чтобы выйти из режима сэмплирования.'
            ]
          },
          { type: 'h3', text: 'Способ B: Через Teenage Engineering EP Sample Tool (WAV-файлы)' },
          {
            type: 'ol',
            items: [
              'Экспортируйте 4 фрагмента в этом приложении в формате `.wav` (`46875 Hz`).',
              'Откройте официальный [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) в Chrome через `EP Tool ↗` и перетащите 4 WAV-файла на свободные слоты (запомните трёхзначные номера, например `701`, `702`, `703`, `704`).',
              {
                text: 'Назначьте их на EP-133:',
                subitems: [
                  'Группа `A` → нажмите `SOUND` → коснитесь **Пэда `1`** → удерживайте `SOUND` и введите на цифрах `7` `0` `1` → нажмите `ENTER`.',
                  'То же самое для группы `B` (Пэд `1` → `702`), `C` (Пэд `1` → `703`) и `D` (Пэд `1` → `704`).'
                ]
              },
              'Нажмите `MAIN`, чтобы вернуться на главный экран.'
            ]
          }
        ]
      },
      {
        id: 'step-4',
        number: '04',
        title: 'Играть каждый сэмпл на всех пэдах в разных тональностях (KEYS)',
        blocks: [
          { type: 'p', text: 'Именно здесь чаще всего возникает путаница на EP-133:' },
          {
            type: 'ul',
            items: [
              '**Без режима `KEYS` (`MAIN`):** Каждый из 12 пэдов запускает *разный* сэмпл (пэды 1–12).',
              '**В режиме `KEYS` (`KEYS`):** Один выбранный сэмпл автоматически раскладывается по **разным высотам тона на все 12 пэдов** (и на все 128 MIDI-нот!).'
            ]
          },
          { type: 'h3', text: 'Как включить' },
          {
            type: 'ol',
            items: [
              'Нажмите `MAIN`.',
              'Выберите группу `A` и коротко нажмите **Пэд `1`** (ваш 1-й водный сэмпл).',
              'Нажмите `KEYS` (кнопка загорится).',
              'Теперь все 12 пэдов играют сэмпл A в разных высотах!'
            ]
          },
          { type: 'h3', text: 'Настройка лада, тоники и октавы в режиме KEYS' },
          {
            type: 'ul',
            items: [
              'Удерживайте `KEYS` + `−` / `+`: октава ниже / выше.',
              'Удерживайте `KEYS` + `KNOB X` (оранжевая): выбор тоники (Key).',
              'Удерживайте `KEYS` + `KNOB Y` (серая): выбор гаммы (Scale) — например, пентатоника или хроматическая (`12T`).'
            ]
          },
          { type: 'h3', text: 'Живое переключение между A, B, C и D' },
          {
            type: 'p',
            text: 'Просто нажмите `A`, `B`, `C` или `D` (и при необходимости коротко коснитесь **Пэда `1`**) — EP-133 сразу готов играть следующий водный звук по всем нотам.'
          }
        ]
      },
      {
        id: 'step-5',
        number: '05',
        title: 'Управление через Playtronica TouchMe (и доступ ко всем 4 группам)',
        blocks: [
          { type: 'h3', text: 'Базовая настройка MIDI (один раз)' },
          {
            type: 'ol',
            items: [
              '**На EP-133:** `SHIFT` + `ERASE` (системное меню) → выберите MIDI-канал `110` (`mid.chn.all`, приём всех каналов) или `111` (`mid.chn.ch.1`) → подтвердите `ENTER` → нажмите `MAIN`.',
              {
                text: '**В этом приложении (вкладка `01 MIDI-мост`):**',
                subitems: [
                  '**INPUT:** `TouchMe`',
                  '**OUTPUT:** `EP-133`',
                  '**Целевой канал:** `Оригинал` (или `Канал 1`)',
                  '**Октава:** Начните с `−1` (важный совет: по умолчанию TouchMe отправляет очень высокие ноты `C3`–`C6`, MIDI `48–84`. Со сдвигом `−1` в нашем мосте звуки на EP-133 звучат заметно полнее и музыкальнее!).'
                ]
              }
            ]
          },
          { type: 'h3', text: 'Способ игры 1 (Рекомендуется): Один звук по всем нотам (KEYS ВКЛ)' },
          {
            type: 'ul',
            items: [
              'На EP-133 включён режим `KEYS`.',
              '**TouchMe** плавно играет активным сэмплом (например, группа `A`, Пэд `1`) по разным нотам — чем сильнее или влажнее контакт, тем выше звук.',
              'Одной рукой нажимайте `A`, `B`, `C` или `D` на EP-133, переключая 4 водные текстуры прямо во время игры.'
            ]
          },
          { type: 'h3', text: 'Способ игры 2 (Секретный приём!): Все 4 группы без переключения (KEYS ВЫКЛ)' },
          {
            type: 'p',
            text: 'Если нужно, чтобы **одно прикосновение к TouchMe само переходило по группам A, B, C и D в зависимости от силы контакта**, используйте официальную MIDI-раскладку EP-133 в обычном режиме `MAIN` (`KEYS` ВЫКЛ):'
          },
          {
            type: 'table',
            headers: ['MIDI-ноты', 'Назначение на EP-133 (при KEYS ВЫКЛ)'],
            rows: [
              ['`36 – 47`', '**Группа A** (все 12 пэдов)'],
              ['`48 – 59`', '**Группа B** (все 12 пэдов)'],
              ['`60 – 71`', '**Группа C** (все 12 пэдов)'],
              ['`72 – 83`', '**Группа D** (все 12 пэдов)']
            ]
          },
          { type: 'p', text: '**Как настроить этот мультизонный приём:**' },
          {
            type: 'ol',
            items: [
              'В **MIDI-мосте** установите октаву на `−1` (тогда TouchMe охватит `36–72` вместо `48–84`, либо `0` для диапазона `48–84`).',
              'В **группе A** назначьте 1-й сэмпл на несколько пэдов (например, 1–6) и слегка разведите их по высоте через `SOUND` → Pitch (например, `-4`, `-2`, `0`, `+2`, `+5`, `+7`).',
              'Сделайте то же самое в **группе B** (сэмпл 2), **группе C** (сэмпл 3) и **группе D** (сэмпл 4).',
              'Выключите `KEYS` (обычный режим `MAIN`).',
              '**Результат:** Лёгкое касание вызывает глубокие звуки **группы A**, среднее переходит в **B** и **C**, сильный контакт (или погружение в воду!) запускает яркие звуки **группы D** — **все 4 слоя откликаются без переключения на EP-133!**'
            ]
          },
          {
            type: 'callout',
            label: 'Бонус-идея (лайв-лупинг)',
            text: 'В режиме `KEYS` сначала запишите длинный водный фон из **группы C** в луп (`RECORD` + `PLAY`), оставьте его играть на фоне, а затем переключитесь на **группу A** (капли) и играйте поверх живые мелодии через **TouchMe**!'
          }
        ]
      },
      {
        id: 'step-6',
        number: '06',
        title: '6 приёмов саунд-дизайна для красивых звуков воды',
        blocks: [
          {
            type: 'p',
            text: 'Сырые записи воды часто звучат шипяще или обрывисто. Эти 6 приёмов на EP-133 и TouchMe превратят их в тёплые, завораживающие звуковые миры:'
          },
          { type: 'h3', text: '1. Режим воспроизведения для коротких и длинных сэмплов (SHIFT + SOUND)' },
          { type: 'p', text: 'Выберите пэд → нажмите `SHIFT` + `SOUND` → первая страница `SND`:' },
          {
            type: 'ul',
            items: [
              '**Короткие капли (группа A):** `ONE` (One-Shot) → каждая капля доигрывает до конца даже при самом коротком касании TouchMe.',
              '**Длинные водные текстуры (группы B / C / D):** `KEY` (Gate) или `LEG` (Legato) → звук идёт, пока вы касаетесь, а в `LEG` смена нот звучит мягче.'
            ]
          },
          { type: 'h3', text: '2. Мягкая огибающая против щелчков (SHIFT + SOUND → + до ENV)' },
          { type: 'p', text: '**Главный секрет органичного звучания**:' },
          {
            type: 'ul',
            items: [
              '`KNOB X` (Attack): поверните чуть вправо — вода будет вступать мягко, без резкого щелчка.',
              '`KNOB Y` (Release): заметно поверните вправо — при отпускании TouchMe звук плавно растворится вместо резкого обрыва!',
              '*Совет:* удерживайте `SHIFT` при вращении для сверхточной подстройки.'
            ]
          },
          { type: 'h3', text: '3. Магические волны в реверсе (SHIFT + SOUND → + до TIM, OS 2.5+)' },
          {
            type: 'ul',
            items: [
              'На странице `TIM` переведите `KNOB X` в положение `REV` (Reverse).',
              'Капли и всплески задом наперёд превращаются в мечтательные эмбиент-волны! Особенно красиво звучит в **группе D**.'
            ]
          },
          { type: 'h3', text: '4. Объём и глубина с Reverb, Delay или Chorus (кнопка FX)' },
          {
            type: 'ol',
            items: [
              {
                text: 'Нажмите `FX` → выберите кнопками `−` / `+` эффект `REVERB` (или `DELAY` / `CHORUS`).',
                subitems: [
                  '`KNOB X` (Length): средне или высоко — создаёт широкое пространство пещеры или океана.',
                  '`KNOB Y` (Color): поверните чуть влево («темнее») — убирает резкое шипение и делает хвост реверберации бархатным!'
                ]
              },
              '**Уровень FX для каждой группы:** Нажмите `A`, `B`, `C` или `D`, удерживайте `FADER` и выберите пэд `FX` → поднимите фейдер. *Пример:* больше реверба/дилея на капли (A) и чуть меньше на шум ручья (C), чтобы не было каши.'
            ]
          },
          { type: 'h3', text: '5. Смягчить резкое шипение (фильтр низких частот на фейдере)' },
          {
            type: 'ul',
            items: [
              'В воде много высоких частот. Выберите группу (например, **C**) → удерживайте `FADER` и нажмите пэд `LPF` (Low-Pass-фильтр).',
              'Слегка опустите фейдер: резкий шум превратится в тёплый **подводный эмбиент**. А если плавно поднимать фейдер во время игры, звук красиво «всплывает»!'
            ]
          },
          { type: 'h3', text: '6. Сделать сам TouchMe ещё музыкальнее' },
          {
            type: 'ul',
            items: [
              '**Выберите пентатонику:** На обратной стороне TouchMe выставите кольца `SCALE` на **пентатонику** (5 гармоничных нот — как ни прикоснись, фальши не будет!).',
              {
                text: '**Тонкая настройка в Chrome** ([settings.playtronica.com/#/touchme](https://settings.playtronica.com/#/touchme)):',
                subitems: [
                  '**Включите Humanize:** Слегка меняет громкость каждой ноты (вместо жёсткого 127) — капли и волны оживают!',
                  '**Сузьте Custom Range:** Например, до `C3`–`C5` (2 октавы вместо 3). Слишком высокие ноты (`C6`) на водных сэмплах часто звучат тонко и резко.',
                  '**Подстройте Sensitivity:** Если сенсором служит настоящая вода (миска с водой + зажим-крокодил к площадке TouchMe), вода отлично проводит ток — при необходимости чуть снизьте чувствительность для плавных переходов.'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'step-7',
        number: '07',
        title: 'Краткая шпаргалка (главные клавиши EP-133 K.O. II)',
        blocks: [
          {
            type: 'table',
            headers: ['Действие', 'Сочетание клавиш на EP-133'],
            rows: [
              ['Сменить проект (`1`–`9`, `6`–`9` пустые)', 'Удерживать `MAIN` + цифру `1`–`9` (~1 с)'],
              ['Сохранить / продублировать текущую сцену', '`SHIFT` + `MAIN` (*Commit*)'],
              ['Играть звук по разным нотам', 'Группа `A` / `B` / `C` / `D` → Пэд → `KEYS`'],
              ['Сменить октаву в режиме `KEYS`', 'Удерживать `KEYS` + `−` / `+`'],
              ['Тоника / гамма в режиме `KEYS`', 'Удерживать `KEYS` + `KNOB X` / `KNOB Y`'],
              ['Открыть Play-Mode / Envelope / Reverse', 'Нажать пэд → `SHIFT` + `SOUND` → `−` / `+`'],
              ['Точная регулировка ручек', 'Удерживать `SHIFT` + `KNOB X` / `KNOB Y`'],
              ['Выбрать эффект (Reverb / Delay / Chorus)', '`FX` → `−` / `+`'],
              ['Назначить фейдер на громкость / фильтр / FX', 'Удерживать `FADER` + пэд (`LVL`, `LPF`, `FX`, …)'],
              ['Системное меню (MIDI `110`, USB-Rec `510`, USB-Mon `511`)', '`SHIFT` + `ERASE` → ввести номер → `ENTER`'],
              ['Вернуться на главный экран', '`MAIN`']
            ]
          }
        ]
      }
    ]
  },

  uk: {
    title: 'Посібник: EP-133 K.O. II + Playtronica TouchMe',
    shortNote:
      'Цей посібник описує роботу з **Teenage Engineering EP-133 K.O. II** разом із **Playtronica TouchMe** та цим **вебзастосунком TouchMe → EP-133** (MIDI-міст + Семпл-слайсер). Усі комбінації клавіш відповідають офіційному посібнику Teenage Engineering (включно з OS 2.5+) і документації Playtronica.',
    overview: {
      title: 'Огляд: цільове налаштування',
      items: [
        '**1 власний проєкт** на EP-133 (зберігається автоматично, доступний будь-коли).',
        '**4 власні семпли** (короткі та довгі звуки води), розподілені між групами **A, B, C і D**.',
        '**Кожен семпл звучить на різних висотах** на всіх 12 педах і під час гри через **TouchMe**.',
        '**Органічне, м’яке звучання** завдяки обвідній (Envelope), фільтру, реверсу та реверберації.'
      ]
    },
    sections: [
      {
        id: 'step-1',
        number: '01',
        title: 'Створити та зберегти порожній проєкт',
        blocks: [
          {
            type: 'p',
            text: 'EP-133 має **9 проєктів** (`1`–`9`). Із заводу проєкти `1`–`5` містять демо, а **`6`–`9` порожні**.'
          },
          {
            type: 'ol',
            items: [
              'Натисніть `MAIN`, щоб перейти на головний екран.',
              'Утримуйте `MAIN`: активний проєкт почне блимати на цифрових педах `1`–`9`.',
              'Не відпускаючи `MAIN`, утримуйте вільний цифровий пед (наприклад, `6`) приблизно **1 секунду**, доки EP-133 не перемкнеться на новий проєкт.',
              'Відпустіть обидві кнопки — ви у власному проєкті.'
            ]
          },
          { type: 'h3', text: 'Як працює збереження?' },
          {
            type: 'ul',
            items: [
              '**Автозбереження:** EP-133 **миттєво й автоматично** зберігає кожну зміну (завантажені звуки, гучність, фільтри, ефекти, патерни) у пам’яті пристрою. Окремої кнопки «Save» немає.',
              '**Зафіксувати сцену (`COMMIT`):** Коли запишете вдалий патерн і захочете зберегти цю версію, натисніть `SHIFT` + `MAIN`. Поточний стан скопіюється в наступну сцену.',
              '**Резервна копія (рекомендовано):** Під’єднайте EP-133 через USB-C до Chrome, відкрийте [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) (`EP Tool ↗`) і час від часу робіть копію в розділі **Backup / Restore**.'
            ]
          }
        ]
      },
      {
        id: 'step-2',
        number: '02',
        title: 'Підготувати 4 водні семпли (Семпл-слайсер)',
        blocks: [
          {
            type: 'p',
            text: 'Перед перенесенням на EP-133 підготуйте семпли у вкладці **02 Семпл-слайсер**:'
          },
          {
            type: 'table',
            headers: ['Група', 'Рекомендований тип семпла', 'Тривалість', 'Рекомендовані налаштування слайсера'],
            rows: [
              [
                '**A**',
                'Коротка, чітка **крапля води / «бульк»**',
                '0,2 – 0,8 с',
                'Режим *One-Shot*, Fade-In `3 ms`, Fade-Out `25 ms`, Норм. `-0.3 dB`, Моно'
              ],
              [
                '**B**',
                'Середній **сплеск / плескіт хвилі**',
                '1,0 – 2,5 с',
                'Режим *Phrase*, Fade-In `20 ms`, Fade-Out `80 ms`, Норм. `-0.3 dB`, Моно'
              ],
              [
                '**C**',
                'Довгий, спокійний **шум струмка / водна фактура**',
                '3,0 – 8,0 с',
                'Режим *Phrase*, Fade-In `60 ms`, Fade-Out `200 ms`, Норм. `-0.3 dB`, Моно'
              ],
              [
                '**D**',
                '**Особливий звук** (глибоке булькання, підводний тон або дзвін скла)',
                '1,5 – 4,0 с',
                'Режим *Phrase*, Fade-In `30 ms`, Fade-Out `150 ms`, Норм. `-0.3 dB`, Моно'
              ]
            ]
          },
          {
            type: 'callout',
            label: 'Порада',
            text: '**Моно** економить 50% пам’яті EP-133 і починаючи з OS 2.5 дозволяє записувати до **40 секунд** на семпл (у стерео — 20 с). Для звуків води з подальшим стереоревербом на EP-133 моно-джерело звучить особливо чисто й виразно.'
          }
        ]
      },
      {
        id: 'step-3',
        number: '03',
        title: 'Завантажити 4 семпли в групи A, B, C і D',
        blocks: [
          { type: 'p', text: 'Є два способи — оберіть зручніший для вас:' },
          { type: 'h3', text: 'Спосіб A: Пряме надсилання через USB-Audio Live-Send (з OS 2.5, без завантаження файлів)' },
          {
            type: 'ol',
            items: [
              'Під’єднайте EP-133 через **USB-C** до смартфона або ноутбука.',
              'Один раз увімкніть USB-аудіо на EP-133: натисніть `SHIFT` + `ERASE` → оберіть `510` (`smp.usb.rec`) (за потреби `511` `smp.usb.mon` для моніторингу).',
              'На EP-133 натисніть `SAMPLE` → натискайте `+`, доки на дисплеї не з’явиться джерело `USB`.',
              'Натисніть групу `A` → у застосунку натисніть **«Надіслати виділення через USB»** (3-секундний беззвучний відлік) → під час відліку затисніть **Пед `1`** на EP-133 і тримайте, доки семпл не завершиться.',
              {
                text: 'Повторіть те саме для інших груп:',
                subitems: [
                  'Група `B` → **Пед `1`** (Семпл 2)',
                  'Група `C` → **Пед `1`** (Семпл 3)',
                  'Група `D` → **Пед `1`** (Семпл 4)'
                ]
              },
              'Натисніть `MAIN`, щоб вийти з режиму семплювання.'
            ]
          },
          { type: 'h3', text: 'Спосіб B: Через Teenage Engineering EP Sample Tool (WAV-файли)' },
          {
            type: 'ol',
            items: [
              'Експортуйте 4 фрагменти в цьому застосунку як `.wav` (`46875 Hz`).',
              'Відкрийте офіційний [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) у Chrome через `EP Tool ↗` і перетягніть 4 WAV-файли на вільні слоти (запам’ятайте тризначні номери, наприклад `701`, `702`, `703`, `704`).',
              {
                text: 'Призначте їх на EP-133:',
                subitems: [
                  'Група `A` → натисніть `SOUND` → торкніться **Педа `1`** → утримуйте `SOUND` і введіть `7` `0` `1` → натисніть `ENTER`.',
                  'Повторіть для групи `B` (Пед `1` → `702`), `C` (Пед `1` → `703`) та `D` (Пед `1` → `704`).'
                ]
              },
              'Натисніть `MAIN`, щоб повернутися на головний екран.'
            ]
          }
        ]
      },
      {
        id: 'step-4',
        number: '04',
        title: 'Грати кожен семпл на всіх педах у різних висотах (KEYS)',
        blocks: [
          { type: 'p', text: 'Саме тут найчастіше виникає плутанина з EP-133:' },
          {
            type: 'ul',
            items: [
              '**Без режиму `KEYS` (`MAIN`):** Кожен із 12 педів запускає *інший* семпл (педи 1–12).',
              '**У режимі `KEYS` (`KEYS`):** Один вибраний семпл автоматично розподіляється за **різними висотами тону на всі 12 педів** (і на всі 128 MIDI-нот!).'
            ]
          },
          { type: 'h3', text: 'Як увімкнути' },
          {
            type: 'ol',
            items: [
              'Натисніть `MAIN`.',
              'Оберіть групу `A` і коротко натисніть **Пед `1`** (ваш 1-й водний семпл).',
              'Натисніть `KEYS` (кнопка засвітиться).',
              'Тепер усі 12 педів грають семпл A на різних висотах!'
            ]
          },
          { type: 'h3', text: 'Налаштування ладу, тоніки та октави в режимі KEYS' },
          {
            type: 'ul',
            items: [
              'Утримуйте `KEYS` + `−` / `+`: октава нижче / вище.',
              'Утримуйте `KEYS` + `KNOB X` (помаранчева): вибір тоніки (Key).',
              'Утримуйте `KEYS` + `KNOB Y` (сіра): вибір гами (Scale) — наприклад, пентатоніка або хроматична (`12T`).'
            ]
          },
          { type: 'h3', text: 'Перемикання наживо між A, B, C і D' },
          {
            type: 'p',
            text: 'Просто натисніть `A`, `B`, `C` або `D` (і за потреби коротко торкніться **Педа `1`**) — EP-133 одразу готовий грати наступний водний звук по всіх нотах.'
          }
        ]
      },
      {
        id: 'step-5',
        number: '05',
        title: 'Керування через Playtronica TouchMe (і всі 4 групи)',
        blocks: [
          { type: 'h3', text: 'Базове налаштування MIDI (один раз)' },
          {
            type: 'ol',
            items: [
              '**На EP-133:** `SHIFT` + `ERASE` (системне меню) → оберіть MIDI-канал `110` (`mid.chn.all`, прийом усіх каналів) або `111` (`mid.chn.ch.1`) → підтвердіть `ENTER` → натисніть `MAIN`.',
              {
                text: '**У цьому застосунку (вкладка `01 MIDI-міст`):**',
                subitems: [
                  '**INPUT:** `TouchMe`',
                  '**OUTPUT:** `EP-133`',
                  '**Цільовий канал:** `Оригінал` (або `Канал 1`)',
                  '**Октава:** Почніть із `−1` (важлива порада: із заводу TouchMe надсилає дуже високі ноти `C3`–`C6`, MIDI `48–84`. Зі зсувом `−1` у нашому мості звуки на EP-133 стають значно глибшими й музичнішими!).'
                ]
              }
            ]
          },
          { type: 'h3', text: 'Спосіб гри 1 (Рекомендовано): Один звук по всіх нотах (KEYS УВІМК.)' },
          {
            type: 'ul',
            items: [
              'На EP-133 увімкнений режим `KEYS`.',
              '**TouchMe** плавно грає активним семплом (наприклад, група `A`, Пед `1`) на різних висотах — чим сильніший або вологіший контакт, тим вища нота.',
              'Однією рукою натискайте `A`, `B`, `C` або `D` на EP-133, щоб перемикати 4 водні текстури наживо.'
            ]
          },
          { type: 'h3', text: 'Спосіб гри 2 (Секретний прийом!): Усі 4 групи без перемикання (KEYS ВИМК.)' },
          {
            type: 'p',
            text: 'Якщо хочете, щоб **один дотик до TouchMe сам переходив між групами A, B, C і D залежно від сили контакту**, скористайтеся офіційною MIDI-розкладкою EP-133 у звичайному режимі `MAIN` (`KEYS` ВИМК.):'
          },
          {
            type: 'table',
            headers: ['MIDI-ноти', 'Призначення на EP-133 (коли KEYS ВИМК.)'],
            rows: [
              ['`36 – 47`', '**Група A** (усі 12 педів)'],
              ['`48 – 59`', '**Група B** (усі 12 педів)'],
              ['`60 – 71`', '**Група C** (усі 12 педів)'],
              ['`72 – 83`', '**Група D** (усі 12 педів)']
            ]
          },
          { type: 'p', text: '**Як налаштувати цей мультизонний прийом:**' },
          {
            type: 'ol',
            items: [
              'У **MIDI-мості** виставте октаву на `−1` (тоді TouchMe охопить `36–72` замість `48–84`, або `0` для діапазону `48–84`).',
              'У **групі A** призначте 1-й семпл на кілька педів (наприклад, 1–6) і трохи змініть їхню висоту через `SOUND` → Pitch (наприклад, `-4`, `-2`, `0`, `+2`, `+5`, `+7`).',
              'Зробіть те саме в **групі B** (семпл 2), **групі C** (семпл 3) і **групі D** (семпл 4).',
              'Вимкніть `KEYS` (режим `MAIN`).',
              '**Результат:** Легкий дотик запускає глибокі звуки **групи A**, середній переходить у **B** і **C**, сильний контакт (або занурення у воду!) вмикає яскраві звуки **групи D** — **усі 4 шари реагують без перемикання на EP-133!**'
            ]
          },
          {
            type: 'callout',
            label: 'Бонус-ідея (лайв-лупінг)',
            text: 'У режимі `KEYS` спершу запишіть довгий водний фон із **групи C** у луп (`RECORD` + `PLAY`), залиште його звучати на тлі, а потім перейдіть на **групу A** (краплі), щоб награвати зверху живі мелодії через **TouchMe**!'
          }
        ]
      },
      {
        id: 'step-6',
        number: '06',
        title: '6 прийомів саунд-дизайну для гарних звуків води',
        blocks: [
          {
            type: 'p',
            text: 'Сирі записи води часто звучать різкувато або уривчасто. Ці 6 прийомів на EP-133 і TouchMe перетворять їх на теплі, чарівні звукові простори:'
          },
          { type: 'h3', text: '1. Режим відтворення для коротких і довгих семплів (SHIFT + SOUND)' },
          { type: 'p', text: 'Виберіть пед → натисніть `SHIFT` + `SOUND` → перша сторінка `SND`:' },
          {
            type: 'ul',
            items: [
              '**Короткі краплі (група A):** `ONE` (One-Shot) → кожна крапля дограє до кінця навіть від найкоротшого дотику TouchMe.',
              '**Довгі водні фактури (групи B / C / D):** `KEY` (Gate) або `LEG` (Legato) → звук триває, доки ви торкаєтесь, а в `LEG` переходи висоти звучать м’якше.'
            ]
          },
          { type: 'h3', text: '2. М’яка обвідна проти клацань (SHIFT + SOUND → + до ENV)' },
          { type: 'p', text: '**Найголовніший прийом для органічного звучання**:' },
          {
            type: 'ul',
            items: [
              '`KNOB X` (Attack): поверніть трохи праворуч — вода з’являтиметься плавно без різкого клацання.',
              '`KNOB Y` (Release): відчутно поверніть праворуч — після відпускання TouchMe звук лагідно загасатиме замість раптового обриву!',
              '*Порада:* утримуйте `SHIFT` під час обертання для надточної регуляції.'
            ]
          },
          { type: 'h3', text: '3. Магічні хвилі у реверсі (SHIFT + SOUND → + до TIM, OS 2.5+)' },
          {
            type: 'ul',
            items: [
              'На сторінці `TIM` переведіть `KNOB X` у положення `REV` (Reverse).',
              'Краплі та плескіт у зворотному відтворенні перетворюються на мрійливі ембієнт-хвилі! Особливо гарно звучить у **групі D**.'
            ]
          },
          { type: 'h3', text: '4. Простір і глибина з Reverb, Delay або Chorus (кнопка FX)' },
          {
            type: 'ol',
            items: [
              {
                text: 'Натисніть `FX` → оберіть кнопками `−` / `+` ефект `REVERB` (або `DELAY` / `CHORUS`).',
                subitems: [
                  '`KNOB X` (Length): середньо або високо — створює широкий простір печери чи океану.',
                  '`KNOB Y` (Color): поверніть трохи ліворуч («темніше») — прибирає різке шипіння й робить реверберацію оксамитовою!'
                ]
              },
              '**Рівень FX для кожної групи:** Натисніть `A`, `B`, `C` або `D`, утримуйте `FADER` і виберіть пед `FX` → підніміть фейдер. *Приклад:* більше ревербу/ділею на краплі (A), трохи менше на шум струмка (C), щоб мікс лишався прозорим.'
            ]
          },
          { type: 'h3', text: '5. Пом’якшити різке шипіння (фільтр низьких частот на фейдері)' },
          {
            type: 'ul',
            items: [
              'У воді багато високих частот. Оберіть групу (наприклад, **C**) → утримуйте `FADER` і натисніть пед `LPF` (Low-Pass-фільтр).',
              'Трохи опустіть фейдер: різкий шум перетвориться на теплий **підводний ембієнт**. Якщо повільно піднімати фейдер під час гри, звук красиво «виринає»!'
            ]
          },
          { type: 'h3', text: '6. Зробити сам TouchMe ще музикальнішим' },
          {
            type: 'ul',
            items: [
              '**Оберіть пентатоніку:** На звороті TouchMe виставте кільця `SCALE` на **пентатоніку** (5 гармонійних нот — як не торкайся, фальші не буде!).',
              {
                text: '**Тонке налаштування в Chrome** ([settings.playtronica.com/#/touchme](https://settings.playtronica.com/#/touchme)):',
                subitems: [
                  '**Увімкніть Humanize:** Злегка змінює гучність кожної ноти (замість жорсткого 127) — краплі й хвилі звучать набагато живіше!',
                  '**Звузьте Custom Range:** Наприклад, до `C3`–`C5` (2 октави замість 3). Надто високі ноти (`C6`) на водних семплах часто звучать тонко й різко.',
                  '**Підлаштуйте Sensitivity:** Якщо сенсором слугує справжня вода (миска з водою + затискач-крокодил до майданчика TouchMe), вода чудово проводить струм — за потреби трохи знизьте чутливість для плавних переходів.'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'step-7',
        number: '07',
        title: 'Коротка шпаргалка (основні клавіші EP-133 K.O. II)',
        blocks: [
          {
            type: 'table',
            headers: ['Дія', 'Комбінація клавіш на EP-133'],
            rows: [
              ['Змінити проєкт (`1`–`9`, `6`–`9` порожні)', 'Утримувати `MAIN` + цифру `1`–`9` (~1 с)'],
              ['Зберегти / продублювати поточну сцену', '`SHIFT` + `MAIN` (*Commit*)'],
              ['Грати звук у різних висотах', 'Група `A` / `B` / `C` / `D` → Пед → `KEYS`'],
              ['Змінити октаву в режимі `KEYS`', 'Утримувати `KEYS` + `−` / `+`'],
              ['Тоніка / гама в режимі `KEYS`', 'Утримувати `KEYS` + `KNOB X` / `KNOB Y`'],
              ['Відкрити Play-Mode / Envelope / Reverse', 'Натиснути пед → `SHIFT` + `SOUND` → `−` / `+`'],
              ['Точне налаштування регуляторів', 'Утримувати `SHIFT` + `KNOB X` / `KNOB Y`'],
              ['Вибрати ефект (Reverb / Delay / Chorus)', '`FX` → `−` / `+`'],
              ['Призначити фейдер на гучність / фільтр / FX', 'Утримувати `FADER` + пед (`LVL`, `LPF`, `FX`, …)'],
              ['Системне меню (MIDI `110`, USB-Rec `510`, USB-Mon `511`)', '`SHIFT` + `ERASE` → ввести номер → `ENTER`'],
              ['Повернутися на головний екран', '`MAIN`']
            ]
          }
        ]
      }
    ]
  }
};

export function getGuideContent(lang) {
  const normalized = normalizeLanguageCode(lang);
  if (normalized && Object.prototype.hasOwnProperty.call(GUIDE_CONTENT, normalized)) {
    return GUIDE_CONTENT[normalized];
  }
  return GUIDE_CONTENT.en;
}
