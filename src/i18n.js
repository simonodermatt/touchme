// Mehrsprachigkeit (i18n) mit automatischer Device-Systemsprachen-Erkennung
// Reine Kernfunktionen sind vollständig DOM-frei und in Node.js testbar.

export const LANG_STORAGE_KEY = 'touchme_ep133_lang_v1';

export const SUPPORTED_LANGUAGES = ['de', 'en', 'fr', 'it', 'es', 'pt', 'nl', 'ja', 'ru', 'uk'];

export const LANGUAGE_LABELS = {
  de: 'DE · Deutsch',
  en: 'EN · English',
  fr: 'FR · Français',
  it: 'IT · Italiano',
  es: 'ES · Español',
  pt: 'PT · Português',
  nl: 'NL · Nederlands',
  ja: 'JA · 日本語',
  ru: 'RU · Русский',
  uk: 'UK · Українська'
};

export const TRANSLATIONS = {
  de: {
    'app.title': 'TouchMe → EP-133 Suite (MIDI Bridge & Sample Slicer)',
    'header.subtitleBridge': 'USB-MIDI-ROUTER // 01',
    'header.subtitleSlicer': 'SAMPLE-SLICER // 02',
    'header.ledInTitle': 'MIDI-Eingang',
    'header.ledOutTitle': 'MIDI-Ausgang',
    'header.epTool': 'EP Tool',
    'header.epToolTitle': 'Teenage Engineering EP Sample Tool öffnen',
    'nav.ariaLabel': 'Module',
    'nav.bridge': '01 MIDI Bridge',
    'nav.slicer': '02 Sample Slicer',
    'lang.ariaLabel': 'Sprache wählen',
    'lang.autoOption': 'Auto ({lang})',
    'pwa.online': 'ONLINE',
    'pwa.offline': 'OFFLINE',
    'pwa.onlineTitle': 'Online – automatische Cache-Aktualisierung aktiv',
    'pwa.offlineTitle': 'Offline-Modus – App läuft lokal aus dem Cache',
    'pwa.install': 'Install',
    'pwa.installTitle': 'App auf dem Gerät installieren',
    'pwa.updateAvailable': 'Neue App-Version im Cache bereit.',
    'pwa.reload': 'Neu laden',
    'pwa.dismiss': 'Später',

    'bridge.envWarningTitle': 'Web MIDI nicht verfügbar',
    'bridge.envWarningInsecure':
      'Web MIDI braucht HTTPS oder localhost. Öffne diese App über HTTPS (z. B. GitHub Pages) oder einen lokalen Server statt file:// oder HTTP.',
    'bridge.envWarningUnsupported':
      'Dieser Browser unterstützt Web MIDI nicht. Auf Android funktioniert es am zuverlässigsten in Google Chrome.',
    'bridge.btnStart': 'MIDI starten',
    'bridge.btnRescan': 'Ports neu scannen',
    'bridge.wakeLockOff': 'Display wach: AUS',
    'bridge.wakeLockOn': 'Display wach: AN',
    'bridge.wakeLockUnsupported':
      'Wake Lock wird hier nicht unterstützt — Display-Timeout in den Geräteeinstellungen erhöhen.',
    'bridge.wakeLockDenied':
      'Wake Lock abgelehnt (z. B. Energiesparmodus). Display-Timeout manuell erhöhen.',
    'bridge.statusReady': 'Bereit. Tippe auf „MIDI starten“.',
    'bridge.statusRequesting': 'Frage USB-MIDI-Zugriff an …',
    'bridge.statusConnected': 'Verbunden: {input} → {output}',
    'bridge.statusWaitingBoth': 'Warte auf TouchMe und EP-133 am USB-Hub …',
    'bridge.statusWaitingInput': 'Output bereit. TouchMe (Input) fehlt noch.',
    'bridge.statusWaitingOutput': 'Input bereit. EP-133 (Output) fehlt noch.',
    'bridge.statusNoOutput': 'Kein MIDI-Output verbunden.',
    'bridge.statusMidiError': 'MIDI-Zugriff fehlgeschlagen: {error}',
    'bridge.statusSendError': 'Sendefehler: {error}',
    'bridge.portsTitle': 'Ports',
    'bridge.autoReconnect': 'Auto-Reconnect',
    'bridge.inputLabel': 'INPUT (TouchMe)',
    'bridge.outputLabel': 'OUTPUT (EP-133 K.O. II)',
    'bridge.noInputOption': '— Kein MIDI-Input —',
    'bridge.noOutputOption': '— Kein MIDI-Output —',
    'bridge.badgeDisconnected': 'nicht verbunden',
    'bridge.badgeAuto': 'auto',
    'bridge.badgeSaved': 'gemerkt',
    'bridge.badgeManual': 'manuell',
    'bridge.badgeActive': 'aktiv',
    'bridge.routingTitle': 'Routing & Filter',
    'bridge.targetChannel': 'Ziel-Kanal',
    'bridge.channelOriginal': 'Original',
    'bridge.channelNum': 'Kanal {num}',
    'bridge.octaveLabel': 'Oktave (Noten)',
    'bridge.octaveDownAria': 'Eine Oktave tiefer',
    'bridge.octaveUpAria': 'Eine Oktave höher',
    'bridge.pitchBend': 'Pitch Bend',
    'bridge.ccData': 'CC-Daten',
    'bridge.btnTestNote': 'Test-Note (C3)',
    'bridge.btnPanic': 'Panic (CC 123)',
    'bridge.logTitle': 'Live-MIDI-Log',
    'bridge.btnClearLog': 'Leeren',
    'bridge.logEmpty': 'Noch keine MIDI-Signale.',
    'bridge.panicLogDetail': 'CC 123 + CC 120 auf CH 1–16',

    'slicer.workflowTitle': 'EP-133 Workflow:',
    'slicer.workflowText':
      '1. Audio laden/aufnehmen & als WAV/ZIP exportieren → 2. Im TE Sample Tool per USB-C direkt auf Pads ziehen.',
    'slicer.workflowBtn': 'EP Sample Tool öffnen ↗',
    'slicer.btnPickFile': 'Audio-Datei laden',
    'slicer.btnRecord': 'Mic / Line-In',
    'slicer.btnStopRecord': 'Aufnahme stoppen',
    'slicer.statusIdle': 'WAV, MP3, OGG, FLAC, M4A per Drag & Drop oder Button laden.',
    'slicer.statusDecoding': 'Dekodiere {name} …',
    'slicer.statusLoaded': 'Geladen: {name} ({duration})',
    'slicer.statusLoadError': 'Fehler beim Laden: {error}',
    'slicer.errorUnsupportedFormat': 'Format nicht unterstützt',
    'slicer.statusMicUnsupported':
      'Mikrofon-Aufnahme wird in diesem Browser nicht unterstützt (HTTPS erforderlich).',
    'slicer.statusRecording': 'Aufnahme läuft …',
    'slicer.statusProcessingRec': 'Verarbeite Aufnahme …',
    'slicer.statusRecDecodeError': 'Aufnahme konnte nicht dekodiert werden: {error}',
    'slicer.statusMicDenied': 'Mikrofon-Zugriff verweigert: {error}',
    'slicer.infoSampleRate': 'Samplerate',
    'slicer.infoChannels': 'Kanäle',
    'slicer.infoTotal': 'Gesamt',
    'slicer.infoSelection': 'Auswahl',
    'slicer.channelsMono': 'Mono',
    'slicer.channelsMulti': '{count} Kan.',
    'slicer.limitWarnLabel': 'Hinweis:',
    'slicer.limitWarnText':
      'Auswahl ist länger als 20 s (EP-133 K.O. II Sample-Limit pro Pad beachten).',
    'slicer.waveformTitle': 'Wellenform',
    'slicer.canvasPlaceholder': 'Audio laden oder Mikrofon starten',
    'slicer.canvasHint': 'Marker ziehen · 2 Finger zum Zoomen',
    'slicer.btnZoomOutAria': 'Herauszoomen',
    'slicer.btnZoomInAria': 'Hineinzoomen',
    'slicer.btnZoomReset': 'Reset',
    'slicer.scrollLabel': 'Scroll',
    'slicer.scrollAria': 'Wellenform scrollen',
    'slicer.btnPlaySel': '▶ Auswahl',
    'slicer.btnLoopOff': 'Loop: AUS',
    'slicer.btnLoopOn': 'Loop: AN',
    'slicer.btnStop': '■ Stop',
    'slicer.btnPlayAll': '▶ Gesamt',
    'slicer.analyzeTitle': 'Auto-Analyse',
    'slicer.slicesCount': '{count} Slices',
    'slicer.modeOneshot': 'One-Shot / Drums',
    'slicer.modePhrase': 'Phrase / Loop',
    'slicer.typeOneshot': 'One-Shot',
    'slicer.typePhrase': 'Phrase',
    'slicer.maxSlices': 'Max. Slices',
    'slicer.sensitivity': 'Empfindlichkeit',
    'slicer.zeroSnap': 'Zero-Crossing-Snap',
    'slicer.btnAnalyze': 'Analysieren',
    'slicer.slicesEmpty': 'Noch keine Slices analysiert. Tippe auf „Analysieren“.',
    'slicer.statusAnalyzed': '{count} Slices ({mode}) erkannt.',
    'slicer.statusNoSlices': 'Keine deutlichen Abschnitte gefunden — Empfindlichkeit erhöhen.',
    'slicer.slicePlay': '▶ Play',
    'slicer.sliceActive': 'Aktiv',
    'slicer.sliceSelect': 'Auswählen',
    'slicer.exportTitle': 'Fein-Zuschnitt & WAV-Export',
    'slicer.startSec': 'Start (s)',
    'slicer.endSec': 'Ende (s)',
    'slicer.fadeInMs': 'Fade-In (ms)',
    'slicer.fadeOutMs': 'Fade-Out (ms)',
    'slicer.normalize': 'Norm. -0.3 dB',
    'slicer.monoDownmix': 'Mono-Downmix',
    'slicer.exportSrAria': 'Ziel-Samplerate',
    'slicer.srOriginal': 'Original Hz',
    'slicer.btnExportWav': 'Auswahl als WAV laden',
    'slicer.btnExportZip': 'Alle Slices als ZIP (Kit)',
    'slicer.statusBuildingWav': 'Erzeuge WAV …',
    'slicer.statusExportedWav': 'Exportiert: {filename}',
    'slicer.statusExportError': 'Exportfehler: {error}',
    'slicer.statusBuildingZip': 'Erzeuge ZIP mit {count} Slices …',
    'slicer.statusExportedZip': 'Drum-Kit exportiert: {filename} ({count} WAVs)',
    'slicer.statusZipError': 'ZIP-Exportfehler: {error}'
  },

  en: {
    'app.title': 'TouchMe → EP-133 Suite (MIDI Bridge & Sample Slicer)',
    'header.subtitleBridge': 'USB-MIDI-ROUTER // 01',
    'header.subtitleSlicer': 'SAMPLE-SLICER // 02',
    'header.ledInTitle': 'MIDI Input',
    'header.ledOutTitle': 'MIDI Output',
    'header.epTool': 'EP Tool',
    'header.epToolTitle': 'Open Teenage Engineering EP Sample Tool',
    'nav.ariaLabel': 'Modules',
    'nav.bridge': '01 MIDI Bridge',
    'nav.slicer': '02 Sample Slicer',
    'lang.ariaLabel': 'Choose language',
    'lang.autoOption': 'Auto ({lang})',
    'pwa.online': 'ONLINE',
    'pwa.offline': 'OFFLINE',
    'pwa.onlineTitle': 'Online – automatic cache refresh active',
    'pwa.offlineTitle': 'Offline mode – app running locally from cache',
    'pwa.install': 'Install',
    'pwa.installTitle': 'Install app on this device',
    'pwa.updateAvailable': 'New app version ready in cache.',
    'pwa.reload': 'Reload',
    'pwa.dismiss': 'Later',

    'bridge.envWarningTitle': 'Web MIDI not available',
    'bridge.envWarningInsecure':
      'Web MIDI requires HTTPS or localhost. Open this app via HTTPS (e.g. GitHub Pages) or a local server instead of file:// or HTTP.',
    'bridge.envWarningUnsupported':
      'This browser does not support Web MIDI. On Android, Google Chrome works most reliably.',
    'bridge.btnStart': 'Start MIDI',
    'bridge.btnRescan': 'Rescan Ports',
    'bridge.wakeLockOff': 'Keep Screen On: OFF',
    'bridge.wakeLockOn': 'Keep Screen On: ON',
    'bridge.wakeLockUnsupported':
      'Wake Lock is not supported here — increase display timeout in device settings.',
    'bridge.wakeLockDenied':
      'Wake Lock denied (e.g. battery saver mode). Increase display timeout manually.',
    'bridge.statusReady': 'Ready. Tap “Start MIDI”.',
    'bridge.statusRequesting': 'Requesting USB MIDI access …',
    'bridge.statusConnected': 'Connected: {input} → {output}',
    'bridge.statusWaitingBoth': 'Waiting for TouchMe and EP-133 on USB hub …',
    'bridge.statusWaitingInput': 'Output ready. Waiting for TouchMe (Input).',
    'bridge.statusWaitingOutput': 'Input ready. Waiting for EP-133 (Output).',
    'bridge.statusNoOutput': 'No MIDI output connected.',
    'bridge.statusMidiError': 'MIDI access failed: {error}',
    'bridge.statusSendError': 'Send error: {error}',
    'bridge.portsTitle': 'Ports',
    'bridge.autoReconnect': 'Auto-Reconnect',
    'bridge.inputLabel': 'INPUT (TouchMe)',
    'bridge.outputLabel': 'OUTPUT (EP-133 K.O. II)',
    'bridge.noInputOption': '— No MIDI Input —',
    'bridge.noOutputOption': '— No MIDI Output —',
    'bridge.badgeDisconnected': 'disconnected',
    'bridge.badgeAuto': 'auto',
    'bridge.badgeSaved': 'saved',
    'bridge.badgeManual': 'manual',
    'bridge.badgeActive': 'active',
    'bridge.routingTitle': 'Routing & Filter',
    'bridge.targetChannel': 'Target Channel',
    'bridge.channelOriginal': 'Original',
    'bridge.channelNum': 'Channel {num}',
    'bridge.octaveLabel': 'Octave (Notes)',
    'bridge.octaveDownAria': 'One octave down',
    'bridge.octaveUpAria': 'One octave up',
    'bridge.pitchBend': 'Pitch Bend',
    'bridge.ccData': 'CC Data',
    'bridge.btnTestNote': 'Test Note (C3)',
    'bridge.btnPanic': 'Panic (CC 123)',
    'bridge.logTitle': 'Live MIDI Log',
    'bridge.btnClearLog': 'Clear',
    'bridge.logEmpty': 'No MIDI signals yet.',
    'bridge.panicLogDetail': 'CC 123 + CC 120 on CH 1–16',

    'slicer.workflowTitle': 'EP-133 Workflow:',
    'slicer.workflowText':
      '1. Load/record audio & export as WAV/ZIP → 2. Drag onto pads via USB-C in TE Sample Tool.',
    'slicer.workflowBtn': 'Open EP Sample Tool ↗',
    'slicer.btnPickFile': 'Load Audio File',
    'slicer.btnRecord': 'Mic / Line-In',
    'slicer.btnStopRecord': 'Stop Recording',
    'slicer.statusIdle': 'Load WAV, MP3, OGG, FLAC, or M4A via drag & drop or button.',
    'slicer.statusDecoding': 'Decoding {name} …',
    'slicer.statusLoaded': 'Loaded: {name} ({duration})',
    'slicer.statusLoadError': 'Failed to load: {error}',
    'slicer.errorUnsupportedFormat': 'Unsupported format',
    'slicer.statusMicUnsupported':
      'Microphone recording is not supported in this browser (HTTPS required).',
    'slicer.statusRecording': 'Recording …',
    'slicer.statusProcessingRec': 'Processing recording …',
    'slicer.statusRecDecodeError': 'Could not decode recording: {error}',
    'slicer.statusMicDenied': 'Microphone access denied: {error}',
    'slicer.infoSampleRate': 'Sample Rate',
    'slicer.infoChannels': 'Channels',
    'slicer.infoTotal': 'Total',
    'slicer.infoSelection': 'Selection',
    'slicer.channelsMono': 'Mono',
    'slicer.channelsMulti': '{count} ch',
    'slicer.limitWarnLabel': 'Note:',
    'slicer.limitWarnText':
      'Selection exceeds 20 s (note EP-133 K.O. II per-pad sample length limit).',
    'slicer.waveformTitle': 'Waveform',
    'slicer.canvasPlaceholder': 'Load audio or start microphone',
    'slicer.canvasHint': 'Drag markers · 2 fingers to zoom',
    'slicer.btnZoomOutAria': 'Zoom out',
    'slicer.btnZoomInAria': 'Zoom in',
    'slicer.btnZoomReset': 'Reset',
    'slicer.scrollLabel': 'Scroll',
    'slicer.scrollAria': 'Scroll waveform',
    'slicer.btnPlaySel': '▶ Selection',
    'slicer.btnLoopOff': 'Loop: OFF',
    'slicer.btnLoopOn': 'Loop: ON',
    'slicer.btnStop': '■ Stop',
    'slicer.btnPlayAll': '▶ Full',
    'slicer.analyzeTitle': 'Auto-Analyze',
    'slicer.slicesCount': '{count} Slices',
    'slicer.modeOneshot': 'One-Shot / Drums',
    'slicer.modePhrase': 'Phrase / Loop',
    'slicer.typeOneshot': 'One-Shot',
    'slicer.typePhrase': 'Phrase',
    'slicer.maxSlices': 'Max Slices',
    'slicer.sensitivity': 'Sensitivity',
    'slicer.zeroSnap': 'Zero-Crossing Snap',
    'slicer.btnAnalyze': 'Analyze',
    'slicer.slicesEmpty': 'No slices analyzed yet. Tap “Analyze”.',
    'slicer.statusAnalyzed': '{count} slices ({mode}) detected.',
    'slicer.statusNoSlices': 'No clear segments found — try increasing sensitivity.',
    'slicer.slicePlay': '▶ Play',
    'slicer.sliceActive': 'Active',
    'slicer.sliceSelect': 'Select',
    'slicer.exportTitle': 'Fine Trim & WAV Export',
    'slicer.startSec': 'Start (s)',
    'slicer.endSec': 'End (s)',
    'slicer.fadeInMs': 'Fade-In (ms)',
    'slicer.fadeOutMs': 'Fade-Out (ms)',
    'slicer.normalize': 'Norm. -0.3 dB',
    'slicer.monoDownmix': 'Mono Downmix',
    'slicer.exportSrAria': 'Target sample rate',
    'slicer.srOriginal': 'Original Hz',
    'slicer.btnExportWav': 'Download Selection WAV',
    'slicer.btnExportZip': 'All Slices as ZIP (Kit)',
    'slicer.statusBuildingWav': 'Generating WAV …',
    'slicer.statusExportedWav': 'Exported: {filename}',
    'slicer.statusExportError': 'Export error: {error}',
    'slicer.statusBuildingZip': 'Building ZIP with {count} slices …',
    'slicer.statusExportedZip': 'Drum kit exported: {filename} ({count} WAVs)',
    'slicer.statusZipError': 'ZIP export error: {error}'
  },

  fr: {
    'app.title': 'TouchMe → EP-133 Suite (Pont MIDI & Sample Slicer)',
    'header.subtitleBridge': 'ROUTEUR USB-MIDI // 01',
    'header.subtitleSlicer': 'SAMPLE-SLICER // 02',
    'header.ledInTitle': 'Entrée MIDI',
    'header.ledOutTitle': 'Sortie MIDI',
    'header.epTool': 'EP Tool',
    'header.epToolTitle': 'Ouvrir Teenage Engineering EP Sample Tool',
    'nav.ariaLabel': 'Modules',
    'nav.bridge': '01 Pont MIDI',
    'nav.slicer': '02 Sample Slicer',
    'lang.ariaLabel': 'Choisir la langue',
    'lang.autoOption': 'Auto ({lang})',
    'pwa.online': 'EN LIGNE',
    'pwa.offline': 'HORS LIGNE',
    'pwa.onlineTitle': 'En ligne – mise à jour automatique du cache active',
    'pwa.offlineTitle': 'Mode hors ligne – application exécutée depuis le cache',
    'pwa.install': 'Installer',
    'pwa.installTitle': 'Installer l’application sur cet appareil',
    'pwa.updateAvailable': 'Nouvelle version prête dans le cache.',
    'pwa.reload': 'Recharger',
    'pwa.dismiss': 'Plus tard',

    'bridge.envWarningTitle': 'Web MIDI indisponible',
    'bridge.envWarningInsecure':
      'Web MIDI nécessite HTTPS ou localhost. Ouvrez cette app via HTTPS (ex. GitHub Pages) ou un serveur local plutôt que file:// ou HTTP.',
    'bridge.envWarningUnsupported':
      'Ce navigateur ne prend pas en charge Web MIDI. Sur Android, Google Chrome offre la meilleure fiabilité.',
    'bridge.btnStart': 'Démarrer MIDI',
    'bridge.btnRescan': 'Rescanner les ports',
    'bridge.wakeLockOff': 'Écran actif : NON',
    'bridge.wakeLockOn': 'Écran actif : OUI',
    'bridge.wakeLockUnsupported':
      'Wake Lock non pris en charge ici — augmentez la mise en veille de l’écran dans les paramètres.',
    'bridge.wakeLockDenied':
      'Wake Lock refusé (ex. économiseur d’énergie). Augmentez la veille d’écran manuellement.',
    'bridge.statusReady': 'Prêt. Appuyez sur « Démarrer MIDI ».',
    'bridge.statusRequesting': 'Demande d’accès USB MIDI …',
    'bridge.statusConnected': 'Connecté : {input} → {output}',
    'bridge.statusWaitingBoth': 'En attente de TouchMe et EP-133 sur le hub USB …',
    'bridge.statusWaitingInput': 'Sortie prête. TouchMe (entrée) manquant.',
    'bridge.statusWaitingOutput': 'Entrée prête. EP-133 (sortie) manquant.',
    'bridge.statusNoOutput': 'Aucune sortie MIDI connectée.',
    'bridge.statusMidiError': 'Échec de l’accès MIDI : {error}',
    'bridge.statusSendError': 'Erreur d’envoi : {error}',
    'bridge.portsTitle': 'Ports',
    'bridge.autoReconnect': 'Reconnexion auto',
    'bridge.inputLabel': 'ENTRÉE (TouchMe)',
    'bridge.outputLabel': 'SORTIE (EP-133 K.O. II)',
    'bridge.noInputOption': '— Aucune entrée MIDI —',
    'bridge.noOutputOption': '— Aucune sortie MIDI —',
    'bridge.badgeDisconnected': 'déconnecté',
    'bridge.badgeAuto': 'auto',
    'bridge.badgeSaved': 'mémorisé',
    'bridge.badgeManual': 'manuel',
    'bridge.badgeActive': 'actif',
    'bridge.routingTitle': 'Routage & Filtres',
    'bridge.targetChannel': 'Canal cible',
    'bridge.channelOriginal': 'Original',
    'bridge.channelNum': 'Canal {num}',
    'bridge.octaveLabel': 'Octave (Notes)',
    'bridge.octaveDownAria': 'Une octave plus bas',
    'bridge.octaveUpAria': 'Une octave plus haut',
    'bridge.pitchBend': 'Pitch Bend',
    'bridge.ccData': 'Données CC',
    'bridge.btnTestNote': 'Note test (C3)',
    'bridge.btnPanic': 'Panic (CC 123)',
    'bridge.logTitle': 'Journal MIDI en direct',
    'bridge.btnClearLog': 'Effacer',
    'bridge.logEmpty': 'Aucun signal MIDI pour le moment.',
    'bridge.panicLogDetail': 'CC 123 + CC 120 sur CH 1–16',

    'slicer.workflowTitle': 'Workflow EP-133 :',
    'slicer.workflowText':
      '1. Charger/enregistrer et exporter en WAV/ZIP → 2. Glisser sur les pads via USB-C dans TE Sample Tool.',
    'slicer.workflowBtn': 'Ouvrir EP Sample Tool ↗',
    'slicer.btnPickFile': 'Charger un audio',
    'slicer.btnRecord': 'Micro / Entrée ligne',
    'slicer.btnStopRecord': 'Arrêter l’enregistrement',
    'slicer.statusIdle': 'Chargez WAV, MP3, OGG, FLAC ou M4A par glisser-déposer ou bouton.',
    'slicer.statusDecoding': 'Décodage de {name} …',
    'slicer.statusLoaded': 'Chargé : {name} ({duration})',
    'slicer.statusLoadError': 'Erreur de chargement : {error}',
    'slicer.errorUnsupportedFormat': 'Format non pris en charge',
    'slicer.statusMicUnsupported':
      'L’enregistrement micro n’est pas pris en charge ici (HTTPS requis).',
    'slicer.statusRecording': 'Enregistrement en cours …',
    'slicer.statusProcessingRec': 'Traitement de l’enregistrement …',
    'slicer.statusRecDecodeError': 'Impossible de décoder l’enregistrement : {error}',
    'slicer.statusMicDenied': 'Accès micro refusé : {error}',
    'slicer.infoSampleRate': 'Fréquence',
    'slicer.infoChannels': 'Canaux',
    'slicer.infoTotal': 'Total',
    'slicer.infoSelection': 'Sélection',
    'slicer.channelsMono': 'Mono',
    'slicer.channelsMulti': '{count} can.',
    'slicer.limitWarnLabel': 'Remarque :',
    'slicer.limitWarnText':
      'La sélection dépasse 20 s (respectez la limite par pad du EP-133 K.O. II).',
    'slicer.waveformTitle': 'Forme d’onde',
    'slicer.canvasPlaceholder': 'Charger un audio ou démarrer le micro',
    'slicer.canvasHint': 'Glisser les marqueurs · 2 doigts pour zoomer',
    'slicer.btnZoomOutAria': 'Dézoomer',
    'slicer.btnZoomInAria': 'Zoomer',
    'slicer.btnZoomReset': 'Reset',
    'slicer.scrollLabel': 'Défiler',
    'slicer.scrollAria': 'Faire défiler la forme d’onde',
    'slicer.btnPlaySel': '▶ Sélection',
    'slicer.btnLoopOff': 'Boucle : NON',
    'slicer.btnLoopOn': 'Boucle : OUI',
    'slicer.btnStop': '■ Stop',
    'slicer.btnPlayAll': '▶ Tout',
    'slicer.analyzeTitle': 'Analyse auto',
    'slicer.slicesCount': '{count} Slices',
    'slicer.modeOneshot': 'One-Shot / Drums',
    'slicer.modePhrase': 'Phrase / Boucle',
    'slicer.typeOneshot': 'One-Shot',
    'slicer.typePhrase': 'Phrase',
    'slicer.maxSlices': 'Max. Slices',
    'slicer.sensitivity': 'Sensibilité',
    'slicer.zeroSnap': 'Calage passage zéro',
    'slicer.btnAnalyze': 'Analyser',
    'slicer.slicesEmpty': 'Aucun slice analysé. Appuyez sur « Analyser ».',
    'slicer.statusAnalyzed': '{count} slices ({mode}) détectés.',
    'slicer.statusNoSlices': 'Aucun segment net trouvé — augmentez la sensibilité.',
    'slicer.slicePlay': '▶ Lire',
    'slicer.sliceActive': 'Actif',
    'slicer.sliceSelect': 'Choisir',
    'slicer.exportTitle': 'Découpe fine & Export WAV',
    'slicer.startSec': 'Début (s)',
    'slicer.endSec': 'Fin (s)',
    'slicer.fadeInMs': 'Fade-In (ms)',
    'slicer.fadeOutMs': 'Fade-Out (ms)',
    'slicer.normalize': 'Norm. -0.3 dB',
    'slicer.monoDownmix': 'Mixage Mono',
    'slicer.exportSrAria': 'Fréquence cible',
    'slicer.srOriginal': 'Hz d’origine',
    'slicer.btnExportWav': 'Télécharger sélection WAV',
    'slicer.btnExportZip': 'Tous les slices en ZIP (Kit)',
    'slicer.statusBuildingWav': 'Génération WAV …',
    'slicer.statusExportedWav': 'Exporté : {filename}',
    'slicer.statusExportError': 'Erreur d’export : {error}',
    'slicer.statusBuildingZip': 'Création ZIP ({count} slices) …',
    'slicer.statusExportedZip': 'Kit exporté : {filename} ({count} WAV)',
    'slicer.statusZipError': 'Erreur export ZIP : {error}'
  },

  it: {
    'app.title': 'TouchMe → EP-133 Suite (Bridge MIDI & Sample Slicer)',
    'header.subtitleBridge': 'ROUTER USB-MIDI // 01',
    'header.subtitleSlicer': 'SAMPLE-SLICER // 02',
    'header.ledInTitle': 'Ingresso MIDI',
    'header.ledOutTitle': 'Uscita MIDI',
    'header.epTool': 'EP Tool',
    'header.epToolTitle': 'Apri Teenage Engineering EP Sample Tool',
    'nav.ariaLabel': 'Moduli',
    'nav.bridge': '01 Bridge MIDI',
    'nav.slicer': '02 Sample Slicer',
    'lang.ariaLabel': 'Scegli lingua',
    'lang.autoOption': 'Auto ({lang})',
    'pwa.online': 'ONLINE',
    'pwa.offline': 'OFFLINE',
    'pwa.onlineTitle': 'Online – aggiornamento automatico della cache attivo',
    'pwa.offlineTitle': 'Modalità offline – app eseguita dalla cache locale',
    'pwa.install': 'Installa',
    'pwa.installTitle': 'Installa app sul dispositivo',
    'pwa.updateAvailable': 'Nuova versione pronta nella cache.',
    'pwa.reload': 'Ricarica',
    'pwa.dismiss': 'Dopo',

    'bridge.envWarningTitle': 'Web MIDI non disponibile',
    'bridge.envWarningInsecure':
      'Web MIDI richiede HTTPS o localhost. Apri l’app tramite HTTPS (es. GitHub Pages) o un server locale invece di file:// o HTTP.',
    'bridge.envWarningUnsupported':
      'Questo browser non supporta Web MIDI. Su Android funziona meglio con Google Chrome.',
    'bridge.btnStart': 'Avvia MIDI',
    'bridge.btnRescan': 'Riscansiona porte',
    'bridge.wakeLockOff': 'Schermo attivo: OFF',
    'bridge.wakeLockOn': 'Schermo attivo: ON',
    'bridge.wakeLockUnsupported':
      'Wake Lock non supportato qui — aumenta il timeout schermo nelle impostazioni.',
    'bridge.wakeLockDenied':
      'Wake Lock negato (es. risparmio energetico). Aumenta manualmente il timeout schermo.',
    'bridge.statusReady': 'Pronto. Tocca «Avvia MIDI».',
    'bridge.statusRequesting': 'Richiesta accesso USB MIDI …',
    'bridge.statusConnected': 'Connesso: {input} → {output}',
    'bridge.statusWaitingBoth': 'In attesa di TouchMe e EP-133 sull’hub USB …',
    'bridge.statusWaitingInput': 'Uscita pronta. Manca TouchMe (ingresso).',
    'bridge.statusWaitingOutput': 'Ingresso pronto. Manca EP-133 (uscita).',
    'bridge.statusNoOutput': 'Nessuna uscita MIDI connessa.',
    'bridge.statusMidiError': 'Accesso MIDI fallito: {error}',
    'bridge.statusSendError': 'Errore di invio: {error}',
    'bridge.portsTitle': 'Porte',
    'bridge.autoReconnect': 'Auto-riconnessione',
    'bridge.inputLabel': 'INGRESSO (TouchMe)',
    'bridge.outputLabel': 'USCITA (EP-133 K.O. II)',
    'bridge.noInputOption': '— Nessun ingresso MIDI —',
    'bridge.noOutputOption': '— Nessuna uscita MIDI —',
    'bridge.badgeDisconnected': 'disconnesso',
    'bridge.badgeAuto': 'auto',
    'bridge.badgeSaved': 'salvato',
    'bridge.badgeManual': 'manuale',
    'bridge.badgeActive': 'attivo',
    'bridge.routingTitle': 'Routing e Filtri',
    'bridge.targetChannel': 'Canale destinazione',
    'bridge.channelOriginal': 'Originale',
    'bridge.channelNum': 'Canale {num}',
    'bridge.octaveLabel': 'Ottava (Note)',
    'bridge.octaveDownAria': 'Un’ottava sotto',
    'bridge.octaveUpAria': 'Un’ottava sopra',
    'bridge.pitchBend': 'Pitch Bend',
    'bridge.ccData': 'Dati CC',
    'bridge.btnTestNote': 'Nota test (C3)',
    'bridge.btnPanic': 'Panic (CC 123)',
    'bridge.logTitle': 'Log MIDI dal vivo',
    'bridge.btnClearLog': 'Pulisci',
    'bridge.logEmpty': 'Ancora nessun segnale MIDI.',
    'bridge.panicLogDetail': 'CC 123 + CC 120 su CH 1–16',

    'slicer.workflowTitle': 'Workflow EP-133:',
    'slicer.workflowText':
      '1. Carica/registra audio ed esporta WAV/ZIP → 2. Trascina sui pad via USB-C in TE Sample Tool.',
    'slicer.workflowBtn': 'Apri EP Sample Tool ↗',
    'slicer.btnPickFile': 'Carica file audio',
    'slicer.btnRecord': 'Mic / Line-In',
    'slicer.btnStopRecord': 'Ferma registrazione',
    'slicer.statusIdle': 'Carica WAV, MP3, OGG, FLAC o M4A con drag & drop o pulsante.',
    'slicer.statusDecoding': 'Decodifica di {name} …',
    'slicer.statusLoaded': 'Caricato: {name} ({duration})',
    'slicer.statusLoadError': 'Errore di caricamento: {error}',
    'slicer.errorUnsupportedFormat': 'Formato non supportato',
    'slicer.statusMicUnsupported':
      'La registrazione da microfono non è supportata in questo browser (richiede HTTPS).',
    'slicer.statusRecording': 'Registrazione in corso …',
    'slicer.statusProcessingRec': 'Elaborazione registrazione …',
    'slicer.statusRecDecodeError': 'Impossibile decodificare la registrazione: {error}',
    'slicer.statusMicDenied': 'Accesso microfono negato: {error}',
    'slicer.infoSampleRate': 'Frequenza',
    'slicer.infoChannels': 'Canali',
    'slicer.infoTotal': 'Totale',
    'slicer.infoSelection': 'Selezione',
    'slicer.channelsMono': 'Mono',
    'slicer.channelsMulti': '{count} can.',
    'slicer.limitWarnLabel': 'Nota:',
    'slicer.limitWarnText':
      'La selezione supera 20 s (limite sample per pad di EP-133 K.O. II).',
    'slicer.waveformTitle': 'Forma d’onda',
    'slicer.canvasPlaceholder': 'Carica audio o avvia microfono',
    'slicer.canvasHint': 'Trascina i marker · 2 dita per zoom',
    'slicer.btnZoomOutAria': 'Riduci zoom',
    'slicer.btnZoomInAria': 'Aumenta zoom',
    'slicer.btnZoomReset': 'Reset',
    'slicer.scrollLabel': 'Scorri',
    'slicer.scrollAria': 'Scorri forma d’onda',
    'slicer.btnPlaySel': '▶ Selezione',
    'slicer.btnLoopOff': 'Loop: OFF',
    'slicer.btnLoopOn': 'Loop: ON',
    'slicer.btnStop': '■ Stop',
    'slicer.btnPlayAll': '▶ Tutto',
    'slicer.analyzeTitle': 'Auto-Analisi',
    'slicer.slicesCount': '{count} Slice',
    'slicer.modeOneshot': 'One-Shot / Drums',
    'slicer.modePhrase': 'Frase / Loop',
    'slicer.typeOneshot': 'One-Shot',
    'slicer.typePhrase': 'Frase',
    'slicer.maxSlices': 'Max Slice',
    'slicer.sensitivity': 'Sensibilità',
    'slicer.zeroSnap': 'Snap Zero-Crossing',
    'slicer.btnAnalyze': 'Analizza',
    'slicer.slicesEmpty': 'Nessuno slice analizzato. Tocca «Analizza».',
    'slicer.statusAnalyzed': '{count} slice ({mode}) rilevati.',
    'slicer.statusNoSlices': 'Nessuna sezione chiara trovata — aumenta la sensibilità.',
    'slicer.slicePlay': '▶ Play',
    'slicer.sliceActive': 'Attivo',
    'slicer.sliceSelect': 'Seleziona',
    'slicer.exportTitle': 'Taglio fine & Export WAV',
    'slicer.startSec': 'Inizio (s)',
    'slicer.endSec': 'Fine (s)',
    'slicer.fadeInMs': 'Fade-In (ms)',
    'slicer.fadeOutMs': 'Fade-Out (ms)',
    'slicer.normalize': 'Norm. -0.3 dB',
    'slicer.monoDownmix': 'Downmix Mono',
    'slicer.exportSrAria': 'Frequenza di campionamento',
    'slicer.srOriginal': 'Hz originale',
    'slicer.btnExportWav': 'Scarica selezione WAV',
    'slicer.btnExportZip': 'Tutti gli slice in ZIP (Kit)',
    'slicer.statusBuildingWav': 'Creazione WAV …',
    'slicer.statusExportedWav': 'Esportato: {filename}',
    'slicer.statusExportError': 'Errore export: {error}',
    'slicer.statusBuildingZip': 'Creazione ZIP con {count} slice …',
    'slicer.statusExportedZip': 'Drum kit esportato: {filename} ({count} WAV)',
    'slicer.statusZipError': 'Errore export ZIP: {error}'
  },

  es: {
    'app.title': 'TouchMe → EP-133 Suite (Puente MIDI y Sample Slicer)',
    'header.subtitleBridge': 'ENRUTADOR USB-MIDI // 01',
    'header.subtitleSlicer': 'SAMPLE-SLICER // 02',
    'header.ledInTitle': 'Entrada MIDI',
    'header.ledOutTitle': 'Salida MIDI',
    'header.epTool': 'EP Tool',
    'header.epToolTitle': 'Abrir Teenage Engineering EP Sample Tool',
    'nav.ariaLabel': 'Módulos',
    'nav.bridge': '01 Puente MIDI',
    'nav.slicer': '02 Sample Slicer',
    'lang.ariaLabel': 'Elegir idioma',
    'lang.autoOption': 'Auto ({lang})',
    'pwa.online': 'EN LÍNEA',
    'pwa.offline': 'SIN CONEXIÓN',
    'pwa.onlineTitle': 'En línea – actualización automática de caché activa',
    'pwa.offlineTitle': 'Modo sin conexión – app ejecutándose desde la caché local',
    'pwa.install': 'Instalar',
    'pwa.installTitle': 'Instalar app en este dispositivo',
    'pwa.updateAvailable': 'Nueva versión lista en la caché.',
    'pwa.reload': 'Recargar',
    'pwa.dismiss': 'Luego',

    'bridge.envWarningTitle': 'Web MIDI no disponible',
    'bridge.envWarningInsecure':
      'Web MIDI requiere HTTPS o localhost. Abre esta app por HTTPS (p. ej. GitHub Pages) o servidor local en lugar de file:// o HTTP.',
    'bridge.envWarningUnsupported':
      'Este navegador no admite Web MIDI. En Android funciona mejor con Google Chrome.',
    'bridge.btnStart': 'Iniciar MIDI',
    'bridge.btnRescan': 'Reescanear puertos',
    'bridge.wakeLockOff': 'Pantalla activa: NO',
    'bridge.wakeLockOn': 'Pantalla activa: SÍ',
    'bridge.wakeLockUnsupported':
      'Wake Lock no es compatible aquí — aumenta el tiempo de pantalla en ajustes.',
    'bridge.wakeLockDenied':
      'Wake Lock denegado (p. ej. ahorro de batería). Aumenta el tiempo de pantalla manualmente.',
    'bridge.statusReady': 'Listo. Pulsa «Iniciar MIDI».',
    'bridge.statusRequesting': 'Solicitando acceso USB MIDI …',
    'bridge.statusConnected': 'Conectado: {input} → {output}',
    'bridge.statusWaitingBoth': 'Esperando TouchMe y EP-133 en el hub USB …',
    'bridge.statusWaitingInput': 'Salida lista. Falta TouchMe (entrada).',
    'bridge.statusWaitingOutput': 'Entrada lista. Falta EP-133 (salida).',
    'bridge.statusNoOutput': 'No hay salida MIDI conectada.',
    'bridge.statusMidiError': 'Error de acceso MIDI: {error}',
    'bridge.statusSendError': 'Error de envío: {error}',
    'bridge.portsTitle': 'Puertos',
    'bridge.autoReconnect': 'Reconexión auto',
    'bridge.inputLabel': 'ENTRADA (TouchMe)',
    'bridge.outputLabel': 'SALIDA (EP-133 K.O. II)',
    'bridge.noInputOption': '— Sin entrada MIDI —',
    'bridge.noOutputOption': '— Sin salida MIDI —',
    'bridge.badgeDisconnected': 'desconectado',
    'bridge.badgeAuto': 'auto',
    'bridge.badgeSaved': 'guardado',
    'bridge.badgeManual': 'manual',
    'bridge.badgeActive': 'activo',
    'bridge.routingTitle': 'Enrutado y Filtros',
    'bridge.targetChannel': 'Canal destino',
    'bridge.channelOriginal': 'Original',
    'bridge.channelNum': 'Canal {num}',
    'bridge.octaveLabel': 'Octava (Notas)',
    'bridge.octaveDownAria': 'Una octava abajo',
    'bridge.octaveUpAria': 'Una octava arriba',
    'bridge.pitchBend': 'Pitch Bend',
    'bridge.ccData': 'Datos CC',
    'bridge.btnTestNote': 'Nota test (C3)',
    'bridge.btnPanic': 'Panic (CC 123)',
    'bridge.logTitle': 'Registro MIDI en vivo',
    'bridge.btnClearLog': 'Limpiar',
    'bridge.logEmpty': 'Aún no hay señales MIDI.',
    'bridge.panicLogDetail': 'CC 123 + CC 120 en CH 1–16',

    'slicer.workflowTitle': 'Flujo EP-133:',
    'slicer.workflowText':
      '1. Carga/graba audio y exporta WAV/ZIP → 2. Arrastra a los pads por USB-C en TE Sample Tool.',
    'slicer.workflowBtn': 'Abrir EP Sample Tool ↗',
    'slicer.btnPickFile': 'Cargar archivo audio',
    'slicer.btnRecord': 'Mic / Línea',
    'slicer.btnStopRecord': 'Detener grabación',
    'slicer.statusIdle': 'Carga WAV, MP3, OGG, FLAC o M4A arrastrando o con el botón.',
    'slicer.statusDecoding': 'Decodificando {name} …',
    'slicer.statusLoaded': 'Cargado: {name} ({duration})',
    'slicer.statusLoadError': 'Error al cargar: {error}',
    'slicer.errorUnsupportedFormat': 'Formato no compatible',
    'slicer.statusMicUnsupported':
      'La grabación de micrófono no es compatible en este navegador (requiere HTTPS).',
    'slicer.statusRecording': 'Grabando …',
    'slicer.statusProcessingRec': 'Procesando grabación …',
    'slicer.statusRecDecodeError': 'No se pudo decodificar la grabación: {error}',
    'slicer.statusMicDenied': 'Acceso al micrófono denegado: {error}',
    'slicer.infoSampleRate': 'Frecuencia',
    'slicer.infoChannels': 'Canales',
    'slicer.infoTotal': 'Total',
    'slicer.infoSelection': 'Selección',
    'slicer.channelsMono': 'Mono',
    'slicer.channelsMulti': '{count} can.',
    'slicer.limitWarnLabel': 'Aviso:',
    'slicer.limitWarnText':
      'La selección supera 20 s (revisa el límite por pad del EP-133 K.O. II).',
    'slicer.waveformTitle': 'Forma de onda',
    'slicer.canvasPlaceholder': 'Carga audio o inicia el micrófono',
    'slicer.canvasHint': 'Arrastra marcadores · 2 dedos para zoom',
    'slicer.btnZoomOutAria': 'Alejar',
    'slicer.btnZoomInAria': 'Acercar',
    'slicer.btnZoomReset': 'Reset',
    'slicer.scrollLabel': 'Desplazar',
    'slicer.scrollAria': 'Desplazar forma de onda',
    'slicer.btnPlaySel': '▶ Selección',
    'slicer.btnLoopOff': 'Bucle: NO',
    'slicer.btnLoopOn': 'Bucle: SÍ',
    'slicer.btnStop': '■ Stop',
    'slicer.btnPlayAll': '▶ Todo',
    'slicer.analyzeTitle': 'Auto-Análisis',
    'slicer.slicesCount': '{count} Slices',
    'slicer.modeOneshot': 'One-Shot / Batería',
    'slicer.modePhrase': 'Frase / Bucle',
    'slicer.typeOneshot': 'One-Shot',
    'slicer.typePhrase': 'Frase',
    'slicer.maxSlices': 'Máx. Slices',
    'slicer.sensitivity': 'Sensibilidad',
    'slicer.zeroSnap': 'Ajuste cruce cero',
    'slicer.btnAnalyze': 'Analizar',
    'slicer.slicesEmpty': 'Aún no hay slices analizados. Pulsa «Analizar».',
    'slicer.statusAnalyzed': '{count} slices ({mode}) detectados.',
    'slicer.statusNoSlices': 'No se encontraron segmentos claros — sube la sensibilidad.',
    'slicer.slicePlay': '▶ Play',
    'slicer.sliceActive': 'Activo',
    'slicer.sliceSelect': 'Elegir',
    'slicer.exportTitle': 'Recorte fino y Export WAV',
    'slicer.startSec': 'Inicio (s)',
    'slicer.endSec': 'Fin (s)',
    'slicer.fadeInMs': 'Fade-In (ms)',
    'slicer.fadeOutMs': 'Fade-Out (ms)',
    'slicer.normalize': 'Norm. -0.3 dB',
    'slicer.monoDownmix': 'Mezcla Mono',
    'slicer.exportSrAria': 'Frecuencia de destino',
    'slicer.srOriginal': 'Hz original',
    'slicer.btnExportWav': 'Descargar selección WAV',
    'slicer.btnExportZip': 'Todos los slices en ZIP (Kit)',
    'slicer.statusBuildingWav': 'Generando WAV …',
    'slicer.statusExportedWav': 'Exportado: {filename}',
    'slicer.statusExportError': 'Error de exportación: {error}',
    'slicer.statusBuildingZip': 'Creando ZIP con {count} slices …',
    'slicer.statusExportedZip': 'Kit exportado: {filename} ({count} WAVs)',
    'slicer.statusZipError': 'Error al exportar ZIP: {error}'
  },

  pt: {
    'app.title': 'TouchMe → EP-133 Suite (Ponte MIDI e Sample Slicer)',
    'header.subtitleBridge': 'ROTEADOR USB-MIDI // 01',
    'header.subtitleSlicer': 'SAMPLE-SLICER // 02',
    'header.ledInTitle': 'Entrada MIDI',
    'header.ledOutTitle': 'Saída MIDI',
    'header.epTool': 'EP Tool',
    'header.epToolTitle': 'Abrir Teenage Engineering EP Sample Tool',
    'nav.ariaLabel': 'Módulos',
    'nav.bridge': '01 Ponte MIDI',
    'nav.slicer': '02 Sample Slicer',
    'lang.ariaLabel': 'Escolher idioma',
    'lang.autoOption': 'Auto ({lang})',
    'pwa.online': 'ONLINE',
    'pwa.offline': 'OFFLINE',
    'pwa.onlineTitle': 'Online – atualização automática do cache ativa',
    'pwa.offlineTitle': 'Modo offline – app rodando do cache local',
    'pwa.install': 'Instalar',
    'pwa.installTitle': 'Instalar app neste dispositivo',
    'pwa.updateAvailable': 'Nova versão pronta no cache.',
    'pwa.reload': 'Recarregar',
    'pwa.dismiss': 'Depois',

    'bridge.envWarningTitle': 'Web MIDI indisponível',
    'bridge.envWarningInsecure':
      'Web MIDI exige HTTPS ou localhost. Abra este app via HTTPS (ex. GitHub Pages) ou servidor local em vez de file:// ou HTTP.',
    'bridge.envWarningUnsupported':
      'Este navegador não suporta Web MIDI. No Android, o Google Chrome é o mais confiável.',
    'bridge.btnStart': 'Iniciar MIDI',
    'bridge.btnRescan': 'Reescanear portas',
    'bridge.wakeLockOff': 'Tela ligada: NÃO',
    'bridge.wakeLockOn': 'Tela ligada: SIM',
    'bridge.wakeLockUnsupported':
      'Wake Lock não suportado aqui — aumente o tempo de tela nas configurações.',
    'bridge.wakeLockDenied':
      'Wake Lock negado (ex. economia de bateria). Aumente o tempo de tela manualmente.',
    'bridge.statusReady': 'Pronto. Toque em «Iniciar MIDI».',
    'bridge.statusRequesting': 'Solicitando acesso USB MIDI …',
    'bridge.statusConnected': 'Conectado: {input} → {output}',
    'bridge.statusWaitingBoth': 'Aguardando TouchMe e EP-133 no hub USB …',
    'bridge.statusWaitingInput': 'Saída pronta. Falta TouchMe (entrada).',
    'bridge.statusWaitingOutput': 'Entrada pronta. Falta EP-133 (saída).',
    'bridge.statusNoOutput': 'Nenhuma saída MIDI conectada.',
    'bridge.statusMidiError': 'Falha no acesso MIDI: {error}',
    'bridge.statusSendError': 'Erro de envio: {error}',
    'bridge.portsTitle': 'Portas',
    'bridge.autoReconnect': 'Auto-reconexão',
    'bridge.inputLabel': 'ENTRADA (TouchMe)',
    'bridge.outputLabel': 'SAÍDA (EP-133 K.O. II)',
    'bridge.noInputOption': '— Sem entrada MIDI —',
    'bridge.noOutputOption': '— Sem saída MIDI —',
    'bridge.badgeDisconnected': 'desconectado',
    'bridge.badgeAuto': 'auto',
    'bridge.badgeSaved': 'salvo',
    'bridge.badgeManual': 'manual',
    'bridge.badgeActive': 'ativo',
    'bridge.routingTitle': 'Roteamento e Filtros',
    'bridge.targetChannel': 'Canal destino',
    'bridge.channelOriginal': 'Original',
    'bridge.channelNum': 'Canal {num}',
    'bridge.octaveLabel': 'Oitava (Notas)',
    'bridge.octaveDownAria': 'Uma oitava abaixo',
    'bridge.octaveUpAria': 'Uma oitava acima',
    'bridge.pitchBend': 'Pitch Bend',
    'bridge.ccData': 'Dados CC',
    'bridge.btnTestNote': 'Nota teste (C3)',
    'bridge.btnPanic': 'Panic (CC 123)',
    'bridge.logTitle': 'Log MIDI ao vivo',
    'bridge.btnClearLog': 'Limpar',
    'bridge.logEmpty': 'Nenhum sinal MIDI ainda.',
    'bridge.panicLogDetail': 'CC 123 + CC 120 em CH 1–16',

    'slicer.workflowTitle': 'Fluxo EP-133:',
    'slicer.workflowText':
      '1. Carregue/grave áudio e exporte WAV/ZIP → 2. Arraste para os pads via USB-C no TE Sample Tool.',
    'slicer.workflowBtn': 'Abrir EP Sample Tool ↗',
    'slicer.btnPickFile': 'Carregar arquivo áudio',
    'slicer.btnRecord': 'Mic / Line-In',
    'slicer.btnStopRecord': 'Parar gravação',
    'slicer.statusIdle': 'Carregue WAV, MP3, OGG, FLAC ou M4A arrastando ou pelo botão.',
    'slicer.statusDecoding': 'Decodificando {name} …',
    'slicer.statusLoaded': 'Carregado: {name} ({duration})',
    'slicer.statusLoadError': 'Erro ao carregar: {error}',
    'slicer.errorUnsupportedFormat': 'Formato não suportado',
    'slicer.statusMicUnsupported':
      'Gravação por microfone não suportada neste navegador (HTTPS necessário).',
    'slicer.statusRecording': 'Gravando …',
    'slicer.statusProcessingRec': 'Processando gravação …',
    'slicer.statusRecDecodeError': 'Não foi possível decodificar a gravação: {error}',
    'slicer.statusMicDenied': 'Acesso ao microfone negado: {error}',
    'slicer.infoSampleRate': 'Taxa',
    'slicer.infoChannels': 'Canais',
    'slicer.infoTotal': 'Total',
    'slicer.infoSelection': 'Seleção',
    'slicer.channelsMono': 'Mono',
    'slicer.channelsMulti': '{count} can.',
    'slicer.limitWarnLabel': 'Aviso:',
    'slicer.limitWarnText':
      'A seleção excede 20 s (atenção ao limite por pad do EP-133 K.O. II).',
    'slicer.waveformTitle': 'Forma de onda',
    'slicer.canvasPlaceholder': 'Carregue áudio ou inicie o microfone',
    'slicer.canvasHint': 'Arraste marcadores · 2 dedos para zoom',
    'slicer.btnZoomOutAria': 'Diminuir zoom',
    'slicer.btnZoomInAria': 'Aumentar zoom',
    'slicer.btnZoomReset': 'Reset',
    'slicer.scrollLabel': 'Rolar',
    'slicer.scrollAria': 'Rolar forma de onda',
    'slicer.btnPlaySel': '▶ Seleção',
    'slicer.btnLoopOff': 'Loop: NÃO',
    'slicer.btnLoopOn': 'Loop: SIM',
    'slicer.btnStop': '■ Stop',
    'slicer.btnPlayAll': '▶ Tudo',
    'slicer.analyzeTitle': 'Auto-Análise',
    'slicer.slicesCount': '{count} Slices',
    'slicer.modeOneshot': 'One-Shot / Bateria',
    'slicer.modePhrase': 'Frase / Loop',
    'slicer.typeOneshot': 'One-Shot',
    'slicer.typePhrase': 'Frase',
    'slicer.maxSlices': 'Máx. Slices',
    'slicer.sensitivity': 'Sensibilidade',
    'slicer.zeroSnap': 'Snap Zero-Crossing',
    'slicer.btnAnalyze': 'Analisar',
    'slicer.slicesEmpty': 'Nenhum slice analisado ainda. Toque em «Analisar».',
    'slicer.statusAnalyzed': '{count} slices ({mode}) detectados.',
    'slicer.statusNoSlices': 'Nenhum trecho claro encontrado — aumente a sensibilidade.',
    'slicer.slicePlay': '▶ Play',
    'slicer.sliceActive': 'Ativo',
    'slicer.sliceSelect': 'Selecionar',
    'slicer.exportTitle': 'Corte fino e Export WAV',
    'slicer.startSec': 'Início (s)',
    'slicer.endSec': 'Fim (s)',
    'slicer.fadeInMs': 'Fade-In (ms)',
    'slicer.fadeOutMs': 'Fade-Out (ms)',
    'slicer.normalize': 'Norm. -0.3 dB',
    'slicer.monoDownmix': 'Downmix Mono',
    'slicer.exportSrAria': 'Taxa de amostragem alvo',
    'slicer.srOriginal': 'Hz original',
    'slicer.btnExportWav': 'Baixar seleção WAV',
    'slicer.btnExportZip': 'Todos os slices em ZIP (Kit)',
    'slicer.statusBuildingWav': 'Gerando WAV …',
    'slicer.statusExportedWav': 'Exportado: {filename}',
    'slicer.statusExportError': 'Erro de exportação: {error}',
    'slicer.statusBuildingZip': 'Criando ZIP com {count} slices …',
    'slicer.statusExportedZip': 'Kit exportado: {filename} ({count} WAVs)',
    'slicer.statusZipError': 'Erro ao exportar ZIP: {error}'
  },

  nl: {
    'app.title': 'TouchMe → EP-133 Suite (MIDI Bridge & Sample Slicer)',
    'header.subtitleBridge': 'USB-MIDI-ROUTER // 01',
    'header.subtitleSlicer': 'SAMPLE-SLICER // 02',
    'header.ledInTitle': 'MIDI-ingang',
    'header.ledOutTitle': 'MIDI-uitgang',
    'header.epTool': 'EP Tool',
    'header.epToolTitle': 'Teenage Engineering EP Sample Tool openen',
    'nav.ariaLabel': 'Modules',
    'nav.bridge': '01 MIDI Bridge',
    'nav.slicer': '02 Sample Slicer',
    'lang.ariaLabel': 'Taal kiezen',
    'lang.autoOption': 'Auto ({lang})',
    'pwa.online': 'ONLINE',
    'pwa.offline': 'OFFLINE',
    'pwa.onlineTitle': 'Online – automatische cache-verversing actief',
    'pwa.offlineTitle': 'Offline-modus – app draait lokaal vanuit cache',
    'pwa.install': 'Installeer',
    'pwa.installTitle': 'App op dit apparaat installeren',
    'pwa.updateAvailable': 'Nieuwe versie klaar in cache.',
    'pwa.reload': 'Herladen',
    'pwa.dismiss': 'Later',

    'bridge.envWarningTitle': 'Web MIDI niet beschikbaar',
    'bridge.envWarningInsecure':
      'Web MIDI vereist HTTPS of localhost. Open deze app via HTTPS (bijv. GitHub Pages) of een lokale server in plaats van file:// of HTTP.',
    'bridge.envWarningUnsupported':
      'Deze browser ondersteunt geen Web MIDI. Op Android werkt Google Chrome het meest betrouwbaar.',
    'bridge.btnStart': 'MIDI starten',
    'bridge.btnRescan': 'Poorten opnieuw scannen',
    'bridge.wakeLockOff': 'Scherm wakker: UIT',
    'bridge.wakeLockOn': 'Scherm wakker: AAN',
    'bridge.wakeLockUnsupported':
      'Wake Lock wordt hier niet ondersteund — verhoog de schermtime-out in instellingen.',
    'bridge.wakeLockDenied':
      'Wake Lock geweigerd (bijv. energiebesparing). Verhoog schermtime-out handmatig.',
    'bridge.statusReady': 'Klaar. Tik op „MIDI starten“.',
    'bridge.statusRequesting': 'USB-MIDI-toegang aanvragen …',
    'bridge.statusConnected': 'Verbonden: {input} → {output}',
    'bridge.statusWaitingBoth': 'Wachten op TouchMe en EP-133 op USB-hub …',
    'bridge.statusWaitingInput': 'Uitgang klaar. TouchMe (ingang) ontbreekt nog.',
    'bridge.statusWaitingOutput': 'Ingang klaar. EP-133 (uitgang) ontbreekt nog.',
    'bridge.statusNoOutput': 'Geen MIDI-uitgang verbonden.',
    'bridge.statusMidiError': 'MIDI-toegang mislukt: {error}',
    'bridge.statusSendError': 'Verzendfout: {error}',
    'bridge.portsTitle': 'Poorten',
    'bridge.autoReconnect': 'Auto-herverbinden',
    'bridge.inputLabel': 'INGANG (TouchMe)',
    'bridge.outputLabel': 'UITGANG (EP-133 K.O. II)',
    'bridge.noInputOption': '— Geen MIDI-ingang —',
    'bridge.noOutputOption': '— Geen MIDI-uitgang —',
    'bridge.badgeDisconnected': 'niet verbonden',
    'bridge.badgeAuto': 'auto',
    'bridge.badgeSaved': 'bewaard',
    'bridge.badgeManual': 'handmatig',
    'bridge.badgeActive': 'actief',
    'bridge.routingTitle': 'Routing & Filters',
    'bridge.targetChannel': 'Doelkanaal',
    'bridge.channelOriginal': 'Origineel',
    'bridge.channelNum': 'Kanaal {num}',
    'bridge.octaveLabel': 'Octaaf (Noten)',
    'bridge.octaveDownAria': 'Een octaaf lager',
    'bridge.octaveUpAria': 'Een octaaf hoger',
    'bridge.pitchBend': 'Pitch Bend',
    'bridge.ccData': 'CC-data',
    'bridge.btnTestNote': 'Testnoot (C3)',
    'bridge.btnPanic': 'Panic (CC 123)',
    'bridge.logTitle': 'Live MIDI-log',
    'bridge.btnClearLog': 'Wissen',
    'bridge.logEmpty': 'Nog geen MIDI-signalen.',
    'bridge.panicLogDetail': 'CC 123 + CC 120 op CH 1–16',

    'slicer.workflowTitle': 'EP-133 Workflow:',
    'slicer.workflowText':
      '1. Audio laden/opnemen & als WAV/ZIP exporteren → 2. Via USB-C op pads slepen in TE Sample Tool.',
    'slicer.workflowBtn': 'EP Sample Tool openen ↗',
    'slicer.btnPickFile': 'Audiobestand laden',
    'slicer.btnRecord': 'Mic / Line-In',
    'slicer.btnStopRecord': 'Opname stoppen',
    'slicer.statusIdle': 'Laad WAV, MP3, OGG, FLAC of M4A via slepen of knop.',
    'slicer.statusDecoding': '{name} decoderen …',
    'slicer.statusLoaded': 'Geladen: {name} ({duration})',
    'slicer.statusLoadError': 'Laadfout: {error}',
    'slicer.errorUnsupportedFormat': 'Formaat niet ondersteund',
    'slicer.statusMicUnsupported':
      'Microfoonopname wordt niet ondersteund in deze browser (HTTPS vereist).',
    'slicer.statusRecording': 'Opname bezig …',
    'slicer.statusProcessingRec': 'Opname verwerken …',
    'slicer.statusRecDecodeError': 'Kon opname niet decoderen: {error}',
    'slicer.statusMicDenied': 'Microfoontoegang geweigerd: {error}',
    'slicer.infoSampleRate': 'Samplerate',
    'slicer.infoChannels': 'Kanalen',
    'slicer.infoTotal': 'Totaal',
    'slicer.infoSelection': 'Selectie',
    'slicer.channelsMono': 'Mono',
    'slicer.channelsMulti': '{count} kan.',
    'slicer.limitWarnLabel': 'Let op:',
    'slicer.limitWarnText':
      'Selectie is langer dan 20 s (let op EP-133 K.O. II pad-limiet).',
    'slicer.waveformTitle': 'Golfvorm',
    'slicer.canvasPlaceholder': 'Laad audio of start microfoon',
    'slicer.canvasHint': 'Markers slepen · 2 vingers om te zoomen',
    'slicer.btnZoomOutAria': 'Uitzoomen',
    'slicer.btnZoomInAria': 'Inzoomen',
    'slicer.btnZoomReset': 'Reset',
    'slicer.scrollLabel': 'Scroll',
    'slicer.scrollAria': 'Golfvorm scrollen',
    'slicer.btnPlaySel': '▶ Selectie',
    'slicer.btnLoopOff': 'Loop: UIT',
    'slicer.btnLoopOn': 'Loop: AAN',
    'slicer.btnStop': '■ Stop',
    'slicer.btnPlayAll': '▶ Alles',
    'slicer.analyzeTitle': 'Auto-Analyse',
    'slicer.slicesCount': '{count} Slices',
    'slicer.modeOneshot': 'One-Shot / Drums',
    'slicer.modePhrase': 'Frase / Loop',
    'slicer.typeOneshot': 'One-Shot',
    'slicer.typePhrase': 'Frase',
    'slicer.maxSlices': 'Max. Slices',
    'slicer.sensitivity': 'Gevoeligheid',
    'slicer.zeroSnap': 'Zero-Crossing Snap',
    'slicer.btnAnalyze': 'Analyseren',
    'slicer.slicesEmpty': 'Nog geen slices geanalyseerd. Tik op „Analyseren“.',
    'slicer.statusAnalyzed': '{count} slices ({mode}) gevonden.',
    'slicer.statusNoSlices': 'Geen duidelijke segmenten gevonden — verhoog gevoeligheid.',
    'slicer.slicePlay': '▶ Play',
    'slicer.sliceActive': 'Actief',
    'slicer.sliceSelect': 'Kiezen',
    'slicer.exportTitle': 'Fijnknippen & WAV-Export',
    'slicer.startSec': 'Start (s)',
    'slicer.endSec': 'Einde (s)',
    'slicer.fadeInMs': 'Fade-In (ms)',
    'slicer.fadeOutMs': 'Fade-Out (ms)',
    'slicer.normalize': 'Norm. -0.3 dB',
    'slicer.monoDownmix': 'Mono-downmix',
    'slicer.exportSrAria': 'Doel-samplerate',
    'slicer.srOriginal': 'Origineel Hz',
    'slicer.btnExportWav': 'Selectie als WAV laden',
    'slicer.btnExportZip': 'Alle slices als ZIP (Kit)',
    'slicer.statusBuildingWav': 'WAV maken …',
    'slicer.statusExportedWav': 'Geëxporteerd: {filename}',
    'slicer.statusExportError': 'Exportfout: {error}',
    'slicer.statusBuildingZip': 'ZIP maken met {count} slices …',
    'slicer.statusExportedZip': 'Drumkit geëxporteerd: {filename} ({count} WAVs)',
    'slicer.statusZipError': 'ZIP-exportfout: {error}'
  },

  ja: {
    'app.title': 'TouchMe → EP-133 Suite (MIDIブリッジ & サンプルスライサー)',
    'header.subtitleBridge': 'USB-MIDIルーター // 01',
    'header.subtitleSlicer': 'サンプルスライサー // 02',
    'header.ledInTitle': 'MIDI入力',
    'header.ledOutTitle': 'MIDI出力',
    'header.epTool': 'EP Tool',
    'header.epToolTitle': 'Teenage Engineering EP Sample Tool を開く',
    'nav.ariaLabel': 'モジュール',
    'nav.bridge': '01 MIDI Bridge',
    'nav.slicer': '02 Sample Slicer',
    'lang.ariaLabel': '言語を選択',
    'lang.autoOption': '自動 ({lang})',
    'pwa.online': 'オンライン',
    'pwa.offline': 'オフライン',
    'pwa.onlineTitle': 'オンライン – 自動キャッシュ更新が有効',
    'pwa.offlineTitle': 'オフラインモード – ローカルキャッシュから実行中',
    'pwa.install': 'インストール',
    'pwa.installTitle': 'この端末にアプリをインストール',
    'pwa.updateAvailable': '新しいバージョンがキャッシュに準備されました。',
    'pwa.reload': '再読み込み',
    'pwa.dismiss': '後で',

    'bridge.envWarningTitle': 'Web MIDI は利用できません',
    'bridge.envWarningInsecure':
      'Web MIDI には HTTPS または localhost が必要です。file:// や HTTP ではなく HTTPS（例: GitHub Pages）またはローカルサーバーから開いてください。',
    'bridge.envWarningUnsupported':
      'このブラウザは Web MIDI に非対応です。Android では Google Chrome が最も安定しています。',
    'bridge.btnStart': 'MIDI開始',
    'bridge.btnRescan': 'ポート再スキャン',
    'bridge.wakeLockOff': '画面常時点灯: OFF',
    'bridge.wakeLockOn': '画面常時点灯: ON',
    'bridge.wakeLockUnsupported':
      'Wake Lock 非対応です — 端末設定で画面消灯時間を延長してください。',
    'bridge.wakeLockDenied':
      'Wake Lock が拒否されました（省電力モードなど）。手動で画面消灯時間を変更してください。',
    'bridge.statusReady': '準備完了。「MIDI開始」をタップしてください。',
    'bridge.statusRequesting': 'USB-MIDI アクセスを要求中 …',
    'bridge.statusConnected': '接続済み: {input} → {output}',
    'bridge.statusWaitingBoth': 'USBハブで TouchMe と EP-133 を待機中 …',
    'bridge.statusWaitingInput': '出力準備完了。TouchMe（入力）を待機中。',
    'bridge.statusWaitingOutput': '入力準備完了。EP-133（出力）を待機中。',
    'bridge.statusNoOutput': 'MIDI出力が接続されていません。',
    'bridge.statusMidiError': 'MIDIアクセス失敗: {error}',
    'bridge.statusSendError': '送信エラー: {error}',
    'bridge.portsTitle': 'ポート',
    'bridge.autoReconnect': '自動再接続',
    'bridge.inputLabel': '入力 (TouchMe)',
    'bridge.outputLabel': '出力 (EP-133 K.O. II)',
    'bridge.noInputOption': '— MIDI入力なし —',
    'bridge.noOutputOption': '— MIDI出力なし —',
    'bridge.badgeDisconnected': '未接続',
    'bridge.badgeAuto': '自動',
    'bridge.badgeSaved': '記憶済み',
    'bridge.badgeManual': '手動',
    'bridge.badgeActive': '有効',
    'bridge.routingTitle': 'ルーティング & フィルター',
    'bridge.targetChannel': '出力チャンネル',
    'bridge.channelOriginal': 'オリジナル',
    'bridge.channelNum': 'チャンネル {num}',
    'bridge.octaveLabel': 'オクターブ (ノート)',
    'bridge.octaveDownAria': '1オクターブ下げる',
    'bridge.octaveUpAria': '1オクターブ上げる',
    'bridge.pitchBend': 'ピッチベンド',
    'bridge.ccData': 'CCデータ',
    'bridge.btnTestNote': 'テストノート (C3)',
    'bridge.btnPanic': 'パニック (CC 123)',
    'bridge.logTitle': 'ライブMIDIログ',
    'bridge.btnClearLog': 'クリア',
    'bridge.logEmpty': 'MIDI信号はまだありません。',
    'bridge.panicLogDetail': 'CH 1–16 に CC 123 + CC 120 送信',

    'slicer.workflowTitle': 'EP-133 ワークフロー:',
    'slicer.workflowText':
      '1. 音声を読込/録音し WAV/ZIP 出力 → 2. TE Sample Tool で USB-C 経由パッドへドラッグ。',
    'slicer.workflowBtn': 'EP Sample Tool を開く ↗',
    'slicer.btnPickFile': '音声ファイル読込',
    'slicer.btnRecord': 'マイク / ライン入力',
    'slicer.btnStopRecord': '録音を停止',
    'slicer.statusIdle': 'WAV, MP3, OGG, FLAC, M4A をドラッグ＆ドロップまたはボタンで読込。',
    'slicer.statusDecoding': '{name} をデコード中 …',
    'slicer.statusLoaded': '読込完了: {name} ({duration})',
    'slicer.statusLoadError': '読込エラー: {error}',
    'slicer.errorUnsupportedFormat': '非対応フォーマット',
    'slicer.statusMicUnsupported':
      'このブラウザはマイク録音に非対応です（HTTPSが必要）。',
    'slicer.statusRecording': '録音中 …',
    'slicer.statusProcessingRec': '録音を処理中 …',
    'slicer.statusRecDecodeError': '録音をデコードできませんでした: {error}',
    'slicer.statusMicDenied': 'マイクへのアクセスが拒否されました: {error}',
    'slicer.infoSampleRate': 'サンプルレート',
    'slicer.infoChannels': 'チャンネル',
    'slicer.infoTotal': '全体',
    'slicer.infoSelection': '選択範囲',
    'slicer.channelsMono': 'モノラル',
    'slicer.channelsMulti': '{count} ch',
    'slicer.limitWarnLabel': '注意:',
    'slicer.limitWarnText':
      '選択範囲が20秒を超えています（EP-133 K.O. II のパッド上限に注意）。',
    'slicer.waveformTitle': '波形',
    'slicer.canvasPlaceholder': '音声を読み込むかマイクを開始',
    'slicer.canvasHint': 'マーカードラッグ · 2本指ピンチでズーム',
    'slicer.btnZoomOutAria': 'ズームアウト',
    'slicer.btnZoomInAria': 'ズームイン',
    'slicer.btnZoomReset': 'リセット',
    'slicer.scrollLabel': 'スクロール',
    'slicer.scrollAria': '波形をスクロール',
    'slicer.btnPlaySel': '▶ 選択再生',
    'slicer.btnLoopOff': 'ループ: OFF',
    'slicer.btnLoopOn': 'ループ: ON',
    'slicer.btnStop': '■ 停止',
    'slicer.btnPlayAll': '▶ 全体再生',
    'slicer.analyzeTitle': '自動解析',
    'slicer.slicesCount': '{count} スライス',
    'slicer.modeOneshot': 'ワンショット / ドラム',
    'slicer.modePhrase': 'フレーズ / ループ',
    'slicer.typeOneshot': 'ワンショット',
    'slicer.typePhrase': 'フレーズ',
    'slicer.maxSlices': '最大スライス',
    'slicer.sensitivity': '感度',
    'slicer.zeroSnap': 'ゼロクロス吸着',
    'slicer.btnAnalyze': '解析する',
    'slicer.slicesEmpty': 'まだスライスがありません。「解析する」をタップ。',
    'slicer.statusAnalyzed': '{count} 件のスライス（{mode}）を検出。',
    'slicer.statusNoSlices': '明確な区間が見つかりません — 感度を上げてください。',
    'slicer.slicePlay': '▶ 再生',
    'slicer.sliceActive': '選択中',
    'slicer.sliceSelect': '選択',
    'slicer.exportTitle': '微調整 & WAV出力',
    'slicer.startSec': '開始 (秒)',
    'slicer.endSec': '終了 (秒)',
    'slicer.fadeInMs': 'フェードイン (ms)',
    'slicer.fadeOutMs': 'フェードアウト (ms)',
    'slicer.normalize': '正規化 -0.3 dB',
    'slicer.monoDownmix': 'モノラル変換',
    'slicer.exportSrAria': '出力サンプルレート',
    'slicer.srOriginal': '元の Hz',
    'slicer.btnExportWav': '選択範囲をWAV保存',
    'slicer.btnExportZip': '全スライスをZIP保存 (Kit)',
    'slicer.statusBuildingWav': 'WAV生成中 …',
    'slicer.statusExportedWav': '出力完了: {filename}',
    'slicer.statusExportError': '出力エラー: {error}',
    'slicer.statusBuildingZip': '{count} 件のスライスでZIP作成中 …',
    'slicer.statusExportedZip': 'ドラムキット出力完了: {filename} ({count} WAV)',
    'slicer.statusZipError': 'ZIP出力エラー: {error}'
  },

  ru: {
    'app.title': 'TouchMe → EP-133 Suite (MIDI-мост и сэмпл-слайсер)',
    'header.subtitleBridge': 'USB-MIDI-РОУТЕР // 01',
    'header.subtitleSlicer': 'СЭМПЛ-СЛАЙСЕР // 02',
    'header.ledInTitle': 'MIDI-вход',
    'header.ledOutTitle': 'MIDI-выход',
    'header.epTool': 'EP Tool',
    'header.epToolTitle': 'Открыть Teenage Engineering EP Sample Tool',
    'nav.ariaLabel': 'Модули',
    'nav.bridge': '01 MIDI-мост',
    'nav.slicer': '02 Сэмпл-слайсер',
    'lang.ariaLabel': 'Выбрать язык',
    'lang.autoOption': 'Авто ({lang})',
    'pwa.online': 'ОНЛАЙН',
    'pwa.offline': 'ОФЛАЙН',
    'pwa.onlineTitle': 'Онлайн – автообновление кэша активно',
    'pwa.offlineTitle': 'Офлайн-режим – приложение работает из локального кэша',
    'pwa.install': 'Установить',
    'pwa.installTitle': 'Установить приложение на это устройство',
    'pwa.updateAvailable': 'Новая версия приложения готова в кэше.',
    'pwa.reload': 'Обновить',
    'pwa.dismiss': 'Позже',

    'bridge.envWarningTitle': 'Web MIDI недоступен',
    'bridge.envWarningInsecure':
      'Для Web MIDI требуется HTTPS или localhost. Откройте приложение по HTTPS (например, GitHub Pages) или через локальный сервер вместо file:// или HTTP.',
    'bridge.envWarningUnsupported':
      'Этот браузер не поддерживает Web MIDI. На Android наиболее стабильно работает Google Chrome.',
    'bridge.btnStart': 'Запустить MIDI',
    'bridge.btnRescan': 'Обновить порты',
    'bridge.wakeLockOff': 'Экран активен: ВЫКЛ',
    'bridge.wakeLockOn': 'Экран активен: ВКЛ',
    'bridge.wakeLockUnsupported':
      'Wake Lock здесь не поддерживается — увеличьте тайм-аут экрана в настройках устройства.',
    'bridge.wakeLockDenied':
      'Доступ к Wake Lock отклонён (например, режим энергосбережения). Увеличьте тайм-аут экрана вручную.',
    'bridge.statusReady': 'Готово. Нажмите «Запустить MIDI».',
    'bridge.statusRequesting': 'Запрос доступа к USB-MIDI …',
    'bridge.statusConnected': 'Подключено: {input} → {output}',
    'bridge.statusWaitingBoth': 'Ожидание TouchMe и EP-133 на USB-хабе …',
    'bridge.statusWaitingInput': 'Выход готов. Ожидание TouchMe (вход).',
    'bridge.statusWaitingOutput': 'Вход готов. Ожидание EP-133 (выход).',
    'bridge.statusNoOutput': 'MIDI-выход не подключён.',
    'bridge.statusMidiError': 'Ошибка доступа к MIDI: {error}',
    'bridge.statusSendError': 'Ошибка отправки: {error}',
    'bridge.portsTitle': 'Порты',
    'bridge.autoReconnect': 'Автоподключение',
    'bridge.inputLabel': 'ВХОД (TouchMe)',
    'bridge.outputLabel': 'ВЫХОД (EP-133 K.O. II)',
    'bridge.noInputOption': '— Нет MIDI-входа —',
    'bridge.noOutputOption': '— Нет MIDI-выхода —',
    'bridge.badgeDisconnected': 'не подключено',
    'bridge.badgeAuto': 'авто',
    'bridge.badgeSaved': 'сохранено',
    'bridge.badgeManual': 'вручную',
    'bridge.badgeActive': 'активно',
    'bridge.routingTitle': 'Маршрутизация и фильтры',
    'bridge.targetChannel': 'Целевой канал',
    'bridge.channelOriginal': 'Оригинал',
    'bridge.channelNum': 'Канал {num}',
    'bridge.octaveLabel': 'Октава (ноты)',
    'bridge.octaveDownAria': 'На октаву ниже',
    'bridge.octaveUpAria': 'На октаву выше',
    'bridge.pitchBend': 'Pitch Bend',
    'bridge.ccData': 'Данные CC',
    'bridge.btnTestNote': 'Тест-нота (C3)',
    'bridge.btnPanic': 'Паника (CC 123)',
    'bridge.logTitle': 'Живой MIDI-журнал',
    'bridge.btnClearLog': 'Очистить',
    'bridge.logEmpty': 'MIDI-сигналов пока нет.',
    'bridge.panicLogDetail': 'CC 123 + CC 120 на CH 1–16',

    'slicer.workflowTitle': 'Рабочий процесс EP-133:',
    'slicer.workflowText':
      '1. Загрузите/запишите аудио и экспортируйте WAV/ZIP → 2. Перетащите на пэды по USB-C в TE Sample Tool.',
    'slicer.workflowBtn': 'Открыть EP Sample Tool ↗',
    'slicer.btnPickFile': 'Загрузить аудиофайл',
    'slicer.btnRecord': 'Микрофон / Линия',
    'slicer.btnStopRecord': 'Остановить запись',
    'slicer.statusIdle': 'Загрузите WAV, MP3, OGG, FLAC или M4A перетаскиванием или кнопкой.',
    'slicer.statusDecoding': 'Декодирование {name} …',
    'slicer.statusLoaded': 'Загружено: {name} ({duration})',
    'slicer.statusLoadError': 'Ошибка загрузки: {error}',
    'slicer.errorUnsupportedFormat': 'Формат не поддерживается',
    'slicer.statusMicUnsupported':
      'Запись с микрофона не поддерживается в этом браузере (требуется HTTPS).',
    'slicer.statusRecording': 'Идёт запись …',
    'slicer.statusProcessingRec': 'Обработка записи …',
    'slicer.statusRecDecodeError': 'Не удалось декодировать запись: {error}',
    'slicer.statusMicDenied': 'Доступ к микрофону отклонён: {error}',
    'slicer.infoSampleRate': 'Частота',
    'slicer.infoChannels': 'Каналы',
    'slicer.infoTotal': 'Всего',
    'slicer.infoSelection': 'Выделение',
    'slicer.channelsMono': 'Моно',
    'slicer.channelsMulti': '{count} кан.',
    'slicer.limitWarnLabel': 'Внимание:',
    'slicer.limitWarnText':
      'Выделение длиннее 20 с (учитывайте лимит сэмпла на пэд у EP-133 K.O. II).',
    'slicer.waveformTitle': 'Волновая форма',
    'slicer.canvasPlaceholder': 'Загрузите аудио или включите микрофон',
    'slicer.canvasHint': 'Тяните маркеры · 2 пальца для зума',
    'slicer.btnZoomOutAria': 'Уменьшить масштаб',
    'slicer.btnZoomInAria': 'Увеличить масштаб',
    'slicer.btnZoomReset': 'Сброс',
    'slicer.scrollLabel': 'Прокрутка',
    'slicer.scrollAria': 'Прокрутить волновую форму',
    'slicer.btnPlaySel': '▶ Выделение',
    'slicer.btnLoopOff': 'Луп: ВЫКЛ',
    'slicer.btnLoopOn': 'Луп: ВКЛ',
    'slicer.btnStop': '■ Стоп',
    'slicer.btnPlayAll': '▶ Всё',
    'slicer.analyzeTitle': 'Автоанализ',
    'slicer.slicesCount': '{count} слайсов',
    'slicer.modeOneshot': 'Ваншоты / Ударные',
    'slicer.modePhrase': 'Фраза / Луп',
    'slicer.typeOneshot': 'Ваншот',
    'slicer.typePhrase': 'Фраза',
    'slicer.maxSlices': 'Макс. слайсов',
    'slicer.sensitivity': 'Чувствительность',
    'slicer.zeroSnap': 'Привязка к нулю',
    'slicer.btnAnalyze': 'Анализировать',
    'slicer.slicesEmpty': 'Слайсы ещё не найдены. Нажмите «Анализировать».',
    'slicer.statusAnalyzed': 'Найдено слайсов: {count} ({mode}).',
    'slicer.statusNoSlices': 'Чётких сегментов не найдено — увеличьте чувствительность.',
    'slicer.slicePlay': '▶ Старт',
    'slicer.sliceActive': 'Активен',
    'slicer.sliceSelect': 'Выбрать',
    'slicer.exportTitle': 'Точная обрезка и экспорт WAV',
    'slicer.startSec': 'Начало (с)',
    'slicer.endSec': 'Конец (с)',
    'slicer.fadeInMs': 'Fade-In (мс)',
    'slicer.fadeOutMs': 'Fade-Out (мс)',
    'slicer.normalize': 'Норм. -0.3 дБ',
    'slicer.monoDownmix': 'Моно-даунмикс',
    'slicer.exportSrAria': 'Целевая частота дискретизации',
    'slicer.srOriginal': 'Исходная Гц',
    'slicer.btnExportWav': 'Скачать выделение WAV',
    'slicer.btnExportZip': 'Все слайсы в ZIP (кит)',
    'slicer.statusBuildingWav': 'Создание WAV …',
    'slicer.statusExportedWav': 'Экспортировано: {filename}',
    'slicer.statusExportError': 'Ошибка экспорта: {error}',
    'slicer.statusBuildingZip': 'Создание ZIP ({count} слайсов) …',
    'slicer.statusExportedZip': 'Драм-кит экспортирован: {filename} ({count} WAV)',
    'slicer.statusZipError': 'Ошибка экспорта ZIP: {error}'
  },

  uk: {
    'app.title': 'TouchMe → EP-133 Suite (MIDI-міст і семпл-слайсер)',
    'header.subtitleBridge': 'USB-MIDI-РОУТЕР // 01',
    'header.subtitleSlicer': 'СЕМПЛ-СЛАЙСЕР // 02',
    'header.ledInTitle': 'MIDI-вхід',
    'header.ledOutTitle': 'MIDI-вихід',
    'header.epTool': 'EP Tool',
    'header.epToolTitle': 'Відкрити Teenage Engineering EP Sample Tool',
    'nav.ariaLabel': 'Модулі',
    'nav.bridge': '01 MIDI-міст',
    'nav.slicer': '02 Семпл-слайсер',
    'lang.ariaLabel': 'Обрати мову',
    'lang.autoOption': 'Авто ({lang})',
    'pwa.online': 'ОНЛАЙН',
    'pwa.offline': 'ОФЛАЙН',
    'pwa.onlineTitle': 'Онлайн – автооновлення кешу активне',
    'pwa.offlineTitle': 'Офлайн-режим – застосунок працює з локального кешу',
    'pwa.install': 'Встановити',
    'pwa.installTitle': 'Встановити застосунок на цей пристрій',
    'pwa.updateAvailable': 'Нова версія застосунку готова в кеші.',
    'pwa.reload': 'Оновити',
    'pwa.dismiss': 'Пізніше',

    'bridge.envWarningTitle': 'Web MIDI недоступний',
    'bridge.envWarningInsecure':
      'Для Web MIDI потрібен HTTPS або localhost. Відкрийте застосунок через HTTPS (наприклад, GitHub Pages) або локальний сервер замість file:// чи HTTP.',
    'bridge.envWarningUnsupported':
      'Цей браузер не підтримує Web MIDI. На Android найстабільніше працює Google Chrome.',
    'bridge.btnStart': 'Запустити MIDI',
    'bridge.btnRescan': 'Оновити порти',
    'bridge.wakeLockOff': 'Екран активний: ВИМК',
    'bridge.wakeLockOn': 'Екран активний: УВІМК',
    'bridge.wakeLockUnsupported':
      'Wake Lock тут не підтримується — збільште тайм-аут екрана в налаштуваннях пристрою.',
    'bridge.wakeLockDenied':
      'Доступ до Wake Lock відхилено (наприклад, режим енергозбереження). Збільште тайм-аут екрана вручну.',
    'bridge.statusReady': 'Готово. Натисніть «Запустити MIDI».',
    'bridge.statusRequesting': 'Запит доступу до USB-MIDI …',
    'bridge.statusConnected': 'Підключено: {input} → {output}',
    'bridge.statusWaitingBoth': 'Очікування TouchMe та EP-133 на USB-хабі …',
    'bridge.statusWaitingInput': 'Вихід готовий. Очікування TouchMe (вхід).',
    'bridge.statusWaitingOutput': 'Вхід готовий. Очікування EP-133 (вихід).',
    'bridge.statusNoOutput': 'MIDI-вихід не підключено.',
    'bridge.statusMidiError': 'Помилка доступу до MIDI: {error}',
    'bridge.statusSendError': 'Помилка надсилання: {error}',
    'bridge.portsTitle': 'Порти',
    'bridge.autoReconnect': 'Автопідключення',
    'bridge.inputLabel': 'ВХІД (TouchMe)',
    'bridge.outputLabel': 'ВИХІД (EP-133 K.O. II)',
    'bridge.noInputOption': '— Немає MIDI-входу —',
    'bridge.noOutputOption': '— Немає MIDI-виходу —',
    'bridge.badgeDisconnected': 'не підключено',
    'bridge.badgeAuto': 'авто',
    'bridge.badgeSaved': 'збережено',
    'bridge.badgeManual': 'вручну',
    'bridge.badgeActive': 'активно',
    'bridge.routingTitle': 'Маршрутизація та фільтри',
    'bridge.targetChannel': 'Цільовий канал',
    'bridge.channelOriginal': 'Оригінал',
    'bridge.channelNum': 'Канал {num}',
    'bridge.octaveLabel': 'Октава (ноти)',
    'bridge.octaveDownAria': 'На октаву нижче',
    'bridge.octaveUpAria': 'На октаву вище',
    'bridge.pitchBend': 'Pitch Bend',
    'bridge.ccData': 'Дані CC',
    'bridge.btnTestNote': 'Тест-нота (C3)',
    'bridge.btnPanic': 'Паніка (CC 123)',
    'bridge.logTitle': 'Живий MIDI-журнал',
    'bridge.btnClearLog': 'Очистити',
    'bridge.logEmpty': 'MIDI-сигналів ще немає.',
    'bridge.panicLogDetail': 'CC 123 + CC 120 на CH 1–16',

    'slicer.workflowTitle': 'Робочий процес EP-133:',
    'slicer.workflowText':
      '1. Завантажте/запишіть аудіо та експортуйте WAV/ZIP → 2. Перетягніть на педи через USB-C у TE Sample Tool.',
    'slicer.workflowBtn': 'Відкрити EP Sample Tool ↗',
    'slicer.btnPickFile': 'Завантажити аудіофайл',
    'slicer.btnRecord': 'Мікрофон / Лінія',
    'slicer.btnStopRecord': 'Зупинити запис',
    'slicer.statusIdle': 'Завантажте WAV, MP3, OGG, FLAC або M4A перетягуванням чи кнопкою.',
    'slicer.statusDecoding': 'Декодування {name} …',
    'slicer.statusLoaded': 'Завантажено: {name} ({duration})',
    'slicer.statusLoadError': 'Помилка завантаження: {error}',
    'slicer.errorUnsupportedFormat': 'Формат не підтримується',
    'slicer.statusMicUnsupported':
      'Запис із мікрофона не підтримується в цьому браузері (потрібен HTTPS).',
    'slicer.statusRecording': 'Триває запис …',
    'slicer.statusProcessingRec': 'Обробка запису …',
    'slicer.statusRecDecodeError': 'Не вдалося декодувати запис: {error}',
    'slicer.statusMicDenied': 'Доступ до мікрофона відхилено: {error}',
    'slicer.infoSampleRate': 'Частота',
    'slicer.infoChannels': 'Канали',
    'slicer.infoTotal': 'Усього',
    'slicer.infoSelection': 'Виділення',
    'slicer.channelsMono': 'Моно',
    'slicer.channelsMulti': '{count} кан.',
    'slicer.limitWarnLabel': 'Примітка:',
    'slicer.limitWarnText':
      'Виділення довше за 20 с (зверніть увагу на ліміт семпла на пед у EP-133 K.O. II).',
    'slicer.waveformTitle': 'Хвильова форма',
    'slicer.canvasPlaceholder': 'Завантажте аудіо або увімкніть мікрофон',
    'slicer.canvasHint': 'Тягніть маркери · 2 пальці для зуму',
    'slicer.btnZoomOutAria': 'Зменшити масштаб',
    'slicer.btnZoomInAria': 'Збільшити масштаб',
    'slicer.btnZoomReset': 'Скинути',
    'slicer.scrollLabel': 'Прокрутка',
    'slicer.scrollAria': 'Прокрутити хвильову форму',
    'slicer.btnPlaySel': '▶ Виділення',
    'slicer.btnLoopOff': 'Луп: ВИМК',
    'slicer.btnLoopOn': 'Луп: УВІМК',
    'slicer.btnStop': '■ Стоп',
    'slicer.btnPlayAll': '▶ Усе',
    'slicer.analyzeTitle': 'Автоаналіз',
    'slicer.slicesCount': '{count} слайсів',
    'slicer.modeOneshot': 'Ваншоти / Ударні',
    'slicer.modePhrase': 'Фраза / Луп',
    'slicer.typeOneshot': 'Ваншот',
    'slicer.typePhrase': 'Фраза',
    'slicer.maxSlices': 'Макс. слайсів',
    'slicer.sensitivity': 'Чутливість',
    'slicer.zeroSnap': 'Прив’язка до нуля',
    'slicer.btnAnalyze': 'Аналізувати',
    'slicer.slicesEmpty': 'Слайси ще не проаналізовано. Натисніть «Аналізувати».',
    'slicer.statusAnalyzed': 'Виявлено слайсів: {count} ({mode}).',
    'slicer.statusNoSlices': 'Чітких сегментів не знайдено — збільште чутливість.',
    'slicer.slicePlay': '▶ Грати',
    'slicer.sliceActive': 'Активний',
    'slicer.sliceSelect': 'Обрати',
    'slicer.exportTitle': 'Точне обрізання та експорт WAV',
    'slicer.startSec': 'Початок (с)',
    'slicer.endSec': 'Кінець (с)',
    'slicer.fadeInMs': 'Fade-In (мс)',
    'slicer.fadeOutMs': 'Fade-Out (мс)',
    'slicer.normalize': 'Норм. -0.3 дБ',
    'slicer.monoDownmix': 'Моно-даунмікс',
    'slicer.exportSrAria': 'Цільова частота дискретизації',
    'slicer.srOriginal': 'Вихідна Гц',
    'slicer.btnExportWav': 'Завантажити виділення WAV',
    'slicer.btnExportZip': 'Усі слайси в ZIP (кіт)',
    'slicer.statusBuildingWav': 'Створення WAV …',
    'slicer.statusExportedWav': 'Експортовано: {filename}',
    'slicer.statusExportError': 'Помилка експорту: {error}',
    'slicer.statusBuildingZip': 'Створення ZIP ({count} слайсів) …',
    'slicer.statusExportedZip': 'Драм-кіт експортовано: {filename} ({count} WAV)',
    'slicer.statusZipError': 'Помилка експорту ZIP: {error}'
  }
};

/**
 * Normalisiert einen Sprachcode (z. B. "de-CH", "fr_FR", "ru-RU", "uk-UA") auf einen
 * unterstützten 2-Buchstaben-Code oder gibt null zurück.
 */
export function normalizeLanguageCode(code) {
  if (typeof code !== 'string') return null;
  const cleaned = code.trim().toLowerCase().replace(/_/g, '-');
  if (!cleaned) return null;
  const base = cleaned.split('-')[0];
  if (base === 'ua') return 'uk';
  return SUPPORTED_LANGUAGES.includes(base) ? base : null;
}

/**
 * Erkennt die bevorzugte unterstützte Sprache aus einer priorisierten Liste
 * von Sprachcodes (oder automatisch aus navigator.languages / navigator.language).
 */
export function detectDeviceLanguage(languagesInput = null, fallback = 'en') {
  const candidates = [];

  if (Array.isArray(languagesInput)) {
    candidates.push(...languagesInput);
  } else if (typeof languagesInput === 'string' && languagesInput.trim()) {
    candidates.push(languagesInput);
  } else if (typeof globalThis !== 'undefined' && globalThis.navigator) {
    if (Array.isArray(globalThis.navigator.languages)) {
      candidates.push(...globalThis.navigator.languages);
    }
    if (typeof globalThis.navigator.language === 'string') {
      candidates.push(globalThis.navigator.language);
    }
  }

  for (const tag of candidates) {
    const normalized = normalizeLanguageCode(tag);
    if (normalized) return normalized;
  }

  return normalizeLanguageCode(fallback) || 'en';
}

/**
 * Löst eine Benutzerpräferenz ('auto' oder expliziter Sprachcode) auf eine aktive Sprache auf.
 */
export function resolveLanguage(preference, deviceLanguages = null) {
  if (preference && preference !== 'auto') {
    const direct = normalizeLanguageCode(preference);
    if (direct) return direct;
  }
  return detectDeviceLanguage(deviceLanguages, 'en');
}

/**
 * Übersetzt einen Key für eine bestimmte Sprache mit optionaler {var}-Interpolation.
 */
export function translate(lang, key, params = {}) {
  const active = normalizeLanguageCode(lang) || 'en';
  const dict = TRANSLATIONS[active] || TRANSLATIONS.en;
  let template = dict[key] ?? TRANSLATIONS.en[key] ?? key;

  if (params && typeof params === 'object') {
    template = template.replace(/\{(\w+)\}/g, (match, name) => {
      if (Object.prototype.hasOwnProperty.call(params, name) && params[name] !== undefined) {
        return String(params[name]);
      }
      return match;
    });
  }

  return template;
}

// =====================================================================
// Browser-Runtime-State & Helper
// =====================================================================

let currentPreference = 'auto';
let activeLanguage = 'en';
const changeListeners = new Set();
let browserEventsBound = false;

export function getLanguagePreference() {
  try {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === 'auto' || normalizeLanguageCode(stored)) {
        return stored;
      }
    }
  } catch {
    // Speicher nicht verfügbar
  }
  return currentPreference;
}

export function getActiveLanguage() {
  return activeLanguage;
}

export function t(key, params = {}) {
  return translate(activeLanguage, key, params);
}

export function applyTranslations(root = typeof document !== 'undefined' ? document : null) {
  if (!root) return;

  if (typeof document !== 'undefined' && root === document) {
    document.documentElement.lang = activeLanguage;
    document.title = t('app.title');
  }

  for (const node of root.querySelectorAll('[data-i18n]')) {
    const key = node.getAttribute('data-i18n');
    if (key) node.textContent = t(key);
  }

  for (const node of root.querySelectorAll('[data-i18n-aria]')) {
    const key = node.getAttribute('data-i18n-aria');
    if (key) node.setAttribute('aria-label', t(key));
  }

  for (const node of root.querySelectorAll('[data-i18n-title]')) {
    const key = node.getAttribute('data-i18n-title');
    if (key) node.setAttribute('title', t(key));
  }

  for (const node of root.querySelectorAll('[data-i18n-placeholder]')) {
    const key = node.getAttribute('data-i18n-placeholder');
    if (key) node.setAttribute('placeholder', t(key));
  }

  const langSelect =
    typeof document !== 'undefined' ? document.getElementById('select-language') : null;
  if (langSelect) {
    const detected = detectDeviceLanguage();
    const autoOpt = langSelect.querySelector('option[value="auto"]');
    if (autoOpt) {
      autoOpt.textContent = t('lang.autoOption', { lang: detected.toUpperCase() });
    }
    langSelect.value = currentPreference;
  }
}

function notifyLanguageChange() {
  for (const cb of changeListeners) {
    try {
      cb(activeLanguage, currentPreference);
    } catch {
      // Einzelne Listener-Fehler isolieren
    }
  }
}

export function setLanguagePreference(pref) {
  const validPref = pref === 'auto' ? 'auto' : normalizeLanguageCode(pref) || 'auto';
  currentPreference = validPref;
  activeLanguage = resolveLanguage(currentPreference);

  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LANG_STORAGE_KEY, currentPreference);
    }
  } catch {
    // Speicher nicht verfügbar
  }

  applyTranslations();
  notifyLanguageChange();
  return activeLanguage;
}

export function onLanguageChange(callback) {
  if (typeof callback !== 'function') return () => {};
  changeListeners.add(callback);
  return () => changeListeners.delete(callback);
}

export function initI18n() {
  currentPreference = getLanguagePreference();
  activeLanguage = resolveLanguage(currentPreference);

  if (typeof document !== 'undefined') {
    const langSelect = document.getElementById('select-language');
    if (langSelect && langSelect.options.length !== SUPPORTED_LANGUAGES.length + 1) {
      langSelect.innerHTML = '';
      const autoOpt = document.createElement('option');
      autoOpt.value = 'auto';
      langSelect.appendChild(autoOpt);

      for (const code of SUPPORTED_LANGUAGES) {
        const opt = document.createElement('option');
        opt.value = code;
        opt.textContent = LANGUAGE_LABELS[code] || code.toUpperCase();
        langSelect.appendChild(opt);
      }
    }

    if (langSelect && !langSelect.dataset.i18nBound) {
      langSelect.dataset.i18nBound = '1';
      langSelect.addEventListener('change', () => {
        setLanguagePreference(langSelect.value);
      });
    }
  }

  if (typeof window !== 'undefined' && !browserEventsBound) {
    browserEventsBound = true;
    window.addEventListener('languagechange', () => {
      if (currentPreference === 'auto') {
        activeLanguage = resolveLanguage('auto');
        applyTranslations();
        notifyLanguageChange();
      }
    });
  }

  applyTranslations();
  return activeLanguage;
}
