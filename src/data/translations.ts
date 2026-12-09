import { AppRoute, FaqItem, HowItWorksStep, ModuleSpec, PermissionEntry } from './appData';

export type Language = 'en' | 'bn';

export interface LocalizedData {
  routeTitles: Record<AppRoute, string>;
  nav: {
    home: string;
    features: string;
    architecture: string;
    privacyPolicy: string;
    termsFaq: string;
    supportBtn: string;
    openMenu: string;
    closeMenu: string;
  };
  themeBar: {
    platform: string;
    tagline: string;
    dark: string;
    light: string;
    english: string;
    bangla: string;
    colorThemeLabel: string;
    languageLabel: string;
  };
  footer: {
    description: string;
    packageLabel: string;
    supportLabel: string;
    col1Title: string;
    col2Title: string;
    linkHome: string;
    linkFeatures: string;
    linkArchitecture: string;
    linkPrivacy: string;
    linkTerms: string;
    linkContact: string;
    copyrightSuffix: string;
    switchToLight: string;
    switchToDark: string;
  };
  home: {
    kicker1: string;
    kicker2: string;
    kicker3: string;
    heroTitle: string;
    heroDesc: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stat1Desc: string;
    stat2Title: string;
    stat2Desc: string;
    stat3Desc: string;
    heroImgCaption: string;
    highlightsKicker: string;
    highlightsTitle: string;
    viewAllSpecs: string;
    bento1Tag: string;
    bento1Title: string;
    bento1DescPre: string;
    bento1DescMid: string;
    bento1DescPost: string;
    bento1Sub1Title: string;
    bento1Sub1Desc: string;
    bento1Sub2Title: string;
    bento1Sub2Desc: string;
    bento2Tag: string;
    bento2Title: string;
    bento2Desc: string;
    bento3Tag: string;
    bento3Title: string;
    bento3Desc: string;
    bento4Tag: string;
    bento4Title: string;
    bento4Desc: string;
    bento5Tag: string;
    bento5Title: string;
    bento5Desc: string;
    bento6Tag: string;
    bento6Title: string;
    bento6Desc: string;
    disguiseKicker: string;
    disguiseTitle: string;
    disguiseDesc: string;
    spec1Label: string;
    spec1Val: string;
    spec2Label: string;
    spec2Val: string;
    spec3Label: string;
    spec3Val: string;
  };
  howItWorks: {
    kicker: string;
    title: string;
    subtitle: string;
    stagePrefix: string;
    stageMiddle: string;
    stageTag: string;
    mechanismLabel: string;
    storageLabel: string;
    steps: HowItWorksStep[];
  };
  calculatorDemo: {
    title: string;
    subtitlePre: string;
    subtitleMid: string;
    subtitlePost: string;
    lockBtn: string;
    modeTag: string;
    unlockedStatus: string;
    unlockedDesc: string;
    item1: string;
    item1Tag: string;
    item2: string;
    item2Tag: string;
    item3: string;
    item3Tag: string;
  };
  dataFlow: {
    kicker: string;
    title: string;
    subtitle: string;
    pathLeft: string;
    pathArrow: string;
    pathMid: string;
    pathRight: string;
    zones: {
      id: 'device' | 'drive' | 'servers' | 'control';
      badge: string;
      title: string;
      tag: string;
      summary: string;
      items: { label: string; destination: string }[];
    }[];
  };
  featuresPage: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: { id: 'all' | ModuleSpec['category']; label: string }[];
    modulePrefix: string;
    apisLabel: string;
    detailsLabel: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
    modules: ModuleSpec[];
  };
  architecturePage: {
    kicker: string;
    title: string;
    subtitlePre: string;
    subtitlePost: string;
    storageTitle: string;
    cards: { tag: string; title: string; desc: string }[];
    permTitle: string;
    permSubtitle: string;
    permFilters: { id: 'all' | PermissionEntry['status']; label: string }[];
    colApi: string;
    colPurpose: string;
    colTrigger: string;
    colStatus: string;
    statusUsed: string;
    statusOptional: string;
    statusExcluded: string;
    permissions: PermissionEntry[];
    oauthKicker: string;
    oauthTitle: string;
    oauthPolicyLink: string;
    scopes: { scope: string; label: string; explanation: string }[];
    backupTitle: string;
    backupDesc: string;
    restoreTitle: string;
    restoreDesc: string;
  };
  privacyPage: {
    legalTag: string;
    effectiveLabel: string;
    updatedLabel: string;
    copyUrl: string;
    copiedUrl: string;
    printPdf: string;
    title: string;
    introPre: string;
    introMid: string;
    introMid2: string;
    introPost: string;
    s1Title: string;
    s1P1: string;
    s1P2: string;
    s2Title: string;
    s2Col1: string;
    s2Col2: string;
    s2Col3: string;
    s2Col4: string;
    s2Rows: { cat: string; col: string; share: string; desc: string }[];
    s3Title: string;
    s3Items: { bold: string; text: string }[];
    s4Title: string;
    s4Items: { bold: string; text: string }[];
    s5Title: string;
    s5Intro: string;
    s5Scopes: { scope: string; note: string }[];
    s5Transfer: string;
    s5LimitedTitle: string;
    s5LimitedPre: string;
    s5LimitedLink: string;
    s5LimitedPost: string;
    s5LimitedBullets: string[];
    s6Title: string;
    s6Intro: string;
    s6Items: { bold: string; text: string }[];
    s7Title: string;
    s7Body: string;
    s8Title: string;
    s8Body: string;
    s8App: string;
    s8Pkg: string;
    s8Email: string;
  };
  termsPage: {
    kicker: string;
    title: string;
    subtitle: string;
    termsTitle: string;
    effectivePrefix: string;
    terms: { title: string; body: string }[];
    faqTitle: string;
    faqSubtitle: string;
    searchPlaceholder: string;
    faqFilters: ('All' | FaqItem['category'])[];
    faqFilterLabels: Record<'All' | FaqItem['category'], string>;
    emptyMsg: string;
    emptyBtn: string;
    faqs: FaqItem[];
  };
  contactPage: {
    kicker: string;
    title: string;
    subtitle: string;
    emailCardTitle: string;
    copyBtn: string;
    copiedBtn: string;
    openMailBtn: string;
    tipsTitle: string;
    tips: string[];
    formTitle: string;
    formSubtitle: string;
    topicLabel: string;
    topics: string[];
    osLabel: string;
    emailLabel: string;
    emailPlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    errEmail: string;
    errMsg: string;
    successPre: string;
    successLink: string;
    submitBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, LocalizedData> = {
  en: {
    routeTitles: {
      '/': 'Hidden Vault — Offline-First Privacy Vault for Android',
      '/features': 'Features — Hidden Vault',
      '/architecture': 'Privacy & Data Architecture — Hidden Vault',
      '/privacy-policy': 'Privacy Policy — Hidden Vault (Play & OAuth Compliant)',
      '/terms': 'Terms of Service & FAQ — Hidden Vault',
      '/contact': 'Contact & Support — Hidden Vault',
    },
    nav: {
      home: 'Home',
      features: 'Features',
      architecture: 'Architecture',
      privacyPolicy: 'Privacy Policy',
      termsFaq: 'Terms & FAQ',
      supportBtn: 'Contact Support',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    themeBar: {
      platform: 'Android 10 (API 29) – Android 16 (API 36)',
      tagline: 'No Ads · No Trackers · Offline by Default',
      dark: 'Dark',
      light: 'Light',
      english: 'English',
      bangla: 'বাংলা',
      colorThemeLabel: 'Color Theme',
      languageLabel: 'Language',
    },
    footer: {
      description:
        'An offline-first Android privacy utility for personal media, encrypted credentials, private notes, PDFs, and Play-compliant App Lock.',
      packageLabel: 'Package',
      supportLabel: 'Support',
      col1Title: 'Product & Transparency',
      col2Title: 'Legal, Policies & Support',
      linkHome: 'Home',
      linkFeatures: 'Features',
      linkArchitecture: 'Privacy & Data Architecture',
      linkPrivacy: 'Privacy Policy (Play & OAuth Compliant)',
      linkTerms: 'Terms of Service & Help/FAQ',
      linkContact: 'Contact & Developer Support',
      copyrightSuffix: 'Hidden Vault · Zero Ads · Zero Analytics Trackers · Zero Developer Servers',
      switchToLight: 'Switch to Light Mode',
      switchToDark: 'Switch to Dark Mode',
    },
    home: {
      kicker1: 'Android Privacy Utility',
      kicker2: 'Android 10 (API 29) – Android 16 (API 36)',
      kicker3: 'Zero Ads & Zero Trackers',
      heroTitle: 'Private photos, notes, PDFs, and app lock that stay on your phone.',
      heroDesc:
        'Hidden Vault stores your sensitive files offline inside Android’s private internal sandbox using zero-permission system pickers and Keystore AES-256-GCM encryption—with optional backups straight to your own Google Drive.',
      ctaPrimary: 'Explore Privacy Architecture',
      ctaSecondary: 'Read Privacy Policy',
      stat1Desc: 'Android Keystore + salted SHA-256',
      stat2Title: '0 Servers',
      stat2Desc: 'No backend, no AD_ID, no analytics',
      stat3Desc: 'Narrow user-owned Drive scope',
      heroImgCaption: 'Offline private sandbox · android:allowBackup="false"',
      highlightsKicker: 'Core Capabilities',
      highlightsTitle: 'Five focused modules engineered around Android sandbox boundaries',
      viewAllSpecs: 'View all module specs',
      bento1Tag: '01 · Media Vault',
      bento1Title: 'Zero-Permission Photo & Video Vault',
      bento1DescPre: 'Imports media via Android’s system Photo Picker (PickVisualMedia) or Share menu (ShareReceiverActivity) without requesting ',
      bento1DescMid: 'READ_EXTERNAL_STORAGE or READ_MEDIA_*',
      bento1DescPost: '. Includes custom albums, favorites, search, sorting, full-screen viewer, and a built-in Photo Editor (crop, rotate, adjustments).',
      bento1Sub1Title: 'Private Internal Storage',
      bento1Sub1Desc: 'App-private files directory + Room SQLite database hidden from public galleries.',
      bento1Sub2Title: 'Explicit Export & Share',
      bento1Sub2Desc: 'Exports copies via Android MediaStore; shares via temporary FileProvider URIs only on tap.',
      bento2Tag: '02 · Multi-Layer Locks',
      bento2Title: 'Independent Vault, Notes & PDF Locks',
      bento2Desc:
        'Salted SHA-256 hashes encrypted at rest via Android Keystore (AES-256-GCM), numeric PIN auto-unlock, BiometricPrompt, DOB recovery, and 30s–600s failed-attempt lockouts.',
      bento3Tag: '03 · Decoy Entry',
      bento3Title: 'Functional Calculator Disguise Mode',
      bento3Desc:
        'Operates as an everyday calculator. Entering your secret Calculator Disguise PIN followed by "=" unlocks your private vault without revealing hidden menus.',
      bento4Tag: '04 · Play-Compliant App Lock',
      bento4Title: 'On-Device App Lock Without Accessibility Abuse',
      bento4Desc:
        'Protects chosen apps using UsageStatsManager, SYSTEM_ALERT_WINDOW, a visible Foreground Service notification, ACTION_MAIN / CATEGORY_LAUNCHER intent queries, and local BiometricPrompt. Never uses AccessibilityService or QUERY_ALL_PACKAGES, and stays strictly excluded from cloud backups.',
      bento5Tag: '05 · Notes & PDFs',
      bento5Title: 'Offline Notes & PDF Reader',
      bento5Desc:
        'Rich notes, checklists, auto-save, pinning, text formatting, and attachments, plus Storage Access Framework (OpenDocument) PDF reading inside the sandbox.',
      bento6Tag: '06 · User-Owned Backup',
      bento6Title: 'Optional Google Drive Sync',
      bento6Desc:
        'Uses narrow drive.file scope to save .json manifest & .zip archives straight into your personal "Hidden Vault Backups" folder.',
      disguiseKicker: 'Quick Privacy Switch',
      disguiseTitle: 'Instant calculator cover at the tap of a corner button.',
      disguiseDesc:
        'Hidden Vault does not open into a calculator on initial launch. Instead, a Calculator button sits in the top-right corner inside the app: if someone approaches your screen, tap it to immediately switch to a working calculator so onlookers see only normal math. Entering your secret PIN followed by "=" returns you to your private vault.',
      spec1Label: 'Credential Storage',
      spec1Val: 'Salted SHA-256 + Keystore AES-256-GCM',
      spec2Label: 'Unlock Options',
      spec2Val: 'Calculator PIN · Numeric PIN · BiometricPrompt',
      spec3Label: 'Failed-Attempt Protection',
      spec3Val: 'Escalating lockouts (30s to 600s) + DOB recovery',
    },
    howItWorks: {
      kicker: 'How Hidden Vault Works',
      title: 'Four predictable stages from import to optional Drive backup',
      subtitle:
        'Select each stage below to inspect how Android system APIs, local storage isolation, and optional Google Drive authorization behave.',
      stagePrefix: 'Stage',
      stageMiddle: 'of 04',
      stageTag: 'Android Architecture Flow',
      mechanismLabel: 'System Mechanism',
      storageLabel: 'Storage Boundary',
      steps: [
        {
          step: '01',
          title: 'Zero-Permission Import',
          headline: 'Select media or PDFs through Android system pickers',
          description:
            'Choose photos and videos via PickVisualMedia or the Share menu (ShareReceiverActivity), and import PDFs with OpenDocument. Hidden Vault never scans your entire device storage.',
          mechanism: 'System-scoped URI handoff (PickVisualMedia / OpenDocument)',
          storageLocation: 'Temporary picker grant → Copied to private app sandbox',
          permissionNote: 'Zero broad storage permissions requested',
        },
        {
          step: '02',
          title: 'Sandbox & Keystore Lock',
          headline: 'Files stay isolated offline; credentials stay hardware-encrypted',
          description:
            'Imported media, notes, and PDFs reside inside the app’s private internal files directory and Room database. Lock secrets are stored as salted SHA-256 hashes encrypted with Android Keystore AES-256-GCM.',
          mechanism: 'App-private internal storage + Android Keystore AES-256-GCM',
          storageLocation: 'On-device internal sandbox only (allowBackup="false")',
          permissionNote: 'Hidden from public galleries & OS auto-backups',
        },
        {
          step: '03',
          title: 'Quick Calculator Disguise & App Lock',
          headline: 'Switch to a working calculator anytime from the top-right corner',
          description:
            'Hidden Vault does not launch as a calculator by default—instead, a Calculator option sits in the top-right corner inside the app. If someone walks near you, tap it to switch to a working calculator, then enter your PIN + "=" to return. Optionally lock other installed apps on-device using UsageStatsManager and SYSTEM_ALERT_WINDOW.',
          mechanism: 'Local BiometricPrompt + Play-compliant Usage Access overlay',
          storageLocation: 'App Lock rules stay 100% on-device (never backed up)',
          permissionNote: 'No AccessibilityService & no QUERY_ALL_PACKAGES',
        },
        {
          step: '04',
          title: 'Optional Personal Drive Backup',
          headline: 'Archive straight to your own Google Drive whenever you choose',
          description:
            'If you sign in voluntarily, backups upload directly over HTTPS to your personal "Hidden Vault Backups" folder using the narrow drive.file scope—never passing through any developer server.',
          mechanism: 'Google Play Services Auth + drive.file REST upload',
          storageLocation: 'My Drive → Hidden Vault Backups (.json manifest + .zip)',
          permissionNote: 'Zero developer servers; revoke OAuth access anytime',
        },
      ],
    },
    calculatorDemo: {
      title: 'Interactive Calculator Disguise Preview',
      subtitlePre: 'Try regular math, or enter your set PIN and press',
      subtitleMid: '=',
      subtitlePost: 'to unlock',
      lockBtn: 'Switch to Calculator',
      modeTag: 'Calculator Disguise · Quick Corner Switch',
      unlockedStatus: 'Vault Unlocked (Keystore AES-256-GCM Verified)',
      unlockedDesc:
        'Inside Hidden Vault, all files stay in the app-private internal sandbox with independent optional locks.',
      item1: 'Photo & Video Vault',
      item1Tag: 'Sandbox',
      item2: 'Notes & PDF Reader',
      item2Tag: 'Optional Lock',
      item3: 'Native App Lock',
      item3Tag: 'On-Device',
    },
    dataFlow: {
      kicker: 'Data Flow Transparency',
      title: 'Where Your Data Goes',
      subtitle:
        'Click any destination node below to trace exactly where files, encryption keys, and optional Google Drive backups live.',
      pathLeft: 'Android Private Sandbox',
      pathArrow: '──(HTTPS · Optional drive.file)──▶',
      pathMid: 'Your Google Drive (“Hidden Vault Backups”)',
      pathRight: 'Developer Servers: None (0 bytes)',
      zones: [
        {
          id: 'device',
          badge: 'DEFAULT',
          title: 'On Your Phone (Default / Offline)',
          tag: 'Primary Storage · 100% Local',
          summary:
            'By default, Hidden Vault never touches the internet. All imported media, documents, and lock credentials stay inside your device’s isolated private sandbox.',
          items: [
            {
              label: 'Photos, Videos, Notes, PDFs & Albums',
              destination: 'App Private Sandbox (internal files directory + local Room SQLite database)',
            },
            {
              label: 'Vault PIN, Calculator PIN, Notes Lock & PDF Lock',
              destination: 'Salted SHA-256 hashes encrypted at rest via Android Keystore (AES-256-GCM)',
            },
            {
              label: 'Native App Lock Settings, PINs & Protected Apps',
              destination: 'Strictly on-device only — excluded from cloud backups and OS Auto Backup',
            },
          ],
        },
        {
          id: 'drive',
          badge: 'OPTIONAL',
          title: 'Your Personal Google Drive (Optional Backup Only)',
          tag: 'User-Initiated · Narrow drive.file Scope',
          summary:
            'Only if you voluntarily open Cloud Backup and sign in with Google, your vault archive transfers directly over HTTPS from your phone to your own Google Drive.',
          items: [
            {
              label: 'Backup Folder Destination',
              destination: 'My Drive → Hidden Vault Backups (created & accessed solely via drive.file)',
            },
            {
              label: 'Cloud Backup Files Created',
              destination: 'HiddenVault_<timestamp>_manifest.json + HiddenVault_<timestamp>.zip',
            },
            {
              label: 'Google Account Identity',
              destination: 'userinfo.email & userinfo.profile shown in Settings only; App Lock data excluded',
            },
          ],
        },
        {
          id: 'servers',
          badge: 'ZERO',
          title: 'Developer Servers',
          tag: 'Zero Collection · Zero Infrastructure',
          summary:
            'The developer of Hidden Vault operates zero backend servers. Your photos, notes, PDFs, account email, and backup archives never pass through or rest on any developer-controlled server.',
          items: [
            {
              label: 'Data Collected by Developer',
              destination: 'ZERO bytes collected, ZERO telemetry, ZERO analytics trackers',
            },
            {
              label: 'Advertising & Tracking SDKs',
              destination: 'ZERO ad SDKs, ZERO Advertising ID (AD_ID) usage, ZERO third-party sharing',
            },
            {
              label: 'Android OS Auto Backup',
              destination: 'Explicitly disabled (android:allowBackup="false") to prevent silent cloud leakage',
            },
          ],
        },
        {
          id: 'control',
          badge: 'USER',
          title: 'User Control & Deletion',
          tag: 'Reversible & Self-Sovereign',
          summary:
            'You retain complete ownership over every local and backed-up copy. You can export, delete, wipe, or revoke OAuth permissions at any moment.',
          items: [
            {
              label: 'In-App File & Backup Deletion',
              destination: 'Delete any photo, video, note, PDF, or Drive backup directly inside Hidden Vault',
            },
            {
              label: 'Complete Local Wipe',
              destination: 'Uninstalling Hidden Vault immediately erases the entire local private sandbox',
            },
            {
              label: 'Google Drive & OAuth Revocation',
              destination: 'Sign Out in-app, delete "Hidden Vault Backups" in Drive, or revoke access in Google Account',
            },
          ],
        },
      ],
    },
    featuresPage: {
      kicker: 'Features & Module Specifications',
      title: 'Every module in Hidden Vault, documented accurately',
      subtitle:
        'No exaggerated claims or placeholder features. Below is the exact functional and Android API specification for each module inside Hidden Vault.',
      filters: [
        { id: 'all', label: 'All Modules' },
        { id: 'media', label: 'Media Vault' },
        { id: 'security', label: 'Security & Disguise' },
        { id: 'documents', label: 'Notes & PDFs' },
        { id: 'applock', label: 'App Lock' },
        { id: 'backup', label: 'Cloud Backup' },
      ],
      modulePrefix: 'Module',
      apisLabel: 'Android APIs & Mechanisms',
      detailsLabel: 'Verified Capabilities & Behavior',
      ctaTitle: 'Inspect exact Android permissions & Google Drive OAuth scopes',
      ctaDesc:
        'See which permissions Hidden Vault uses, which invasive permissions are excluded, and how data flows.',
      ctaBtn: 'Privacy & Data Architecture',
      modules: [
        {
          id: 'media-vault',
          category: 'media',
          index: '01',
          title: 'Private Photo & Video Vault + Gallery',
          subtitle: 'Zero-permission media import and isolated sandbox storage',
          summary:
            'Import photos and videos through Android’s system Photo Picker (PickVisualMedia) or directly from Android’s Share menu via ShareReceiverActivity. Hidden Vault never requests broad storage permissions such as READ_EXTERNAL_STORAGE, READ_MEDIA_IMAGES, or READ_MEDIA_VIDEO.',
          technicalDetails: [
            'Stores imported files offline inside the app’s private internal sandbox (app-private files directory + local Room SQLite database), hidden from public gallery apps.',
            'Organize media with custom albums, favorites, instant search, and flexible sorting.',
            'Includes a full-screen media viewer and a built-in Photo Editor supporting crop, rotate, and color adjustments/filters.',
            'Exporting a copy back to your phone uses Android MediaStore; sharing uses temporary FileProvider URIs only when you explicitly tap Share.',
          ],
          androidApis: ['PickVisualMedia', 'ShareReceiverActivity', 'Room SQLite', 'MediaStore (Export)', 'FileProvider (Explicit Share)'],
          accentType: 'violet',
        },
        {
          id: 'security-disguise',
          category: 'security',
          index: '02',
          title: 'Multi-Layer Security & Calculator Disguise',
          subtitle: 'Hardware-backed Keystore encryption and working decoy interface',
          summary:
            'Set independent locks for Vault Lock, Calculator Disguise PIN, optional Notes Lock, and optional PDF Lock. All credentials remain strictly on-device as salted SHA-256 hashes encrypted at rest via Android Keystore (AES-256-GCM).',
          technicalDetails: [
            'Supports numeric PIN auto-unlock and optional on-device BiometricPrompt (fingerprint or face unlock).',
            'Includes Date of Birth recovery and escalating failed-attempt lockouts ranging from 30 seconds up to 600 seconds.',
            'Quick Calculator Disguise button in the top-right corner inside the app: Hidden Vault does not open as a calculator on launch, but tapping the top-right calculator button when someone is nearby instantly switches to a working calculator; entering your secret PIN followed by "=" returns you to the private vault.',
            'Android OS Auto Backup (android:allowBackup="false") is explicitly disabled so private vault files and encryption keys never leak through automatic OS backups.',
          ],
          androidApis: ['Android Keystore (AES-256-GCM)', 'Salted SHA-256', 'BiometricPrompt', 'android:allowBackup="false"'],
          accentType: 'violet',
        },
        {
          id: 'notes-pdf',
          category: 'documents',
          index: '03',
          title: 'Private Notes & Offline PDF Manager',
          subtitle: 'Local rich-text notes, checklists, and sandboxed PDF reading',
          summary:
            'Draft private notes and manage sensitive PDF documents completely offline inside the app sandbox, with independent optional lock protection for both modules.',
          technicalDetails: [
            'Notes Vault supports rich notes and interactive checklists with an auto-save toggle, pinning, text formatting (bold, italic, underline), and media attachments.',
            'Protect Notes independently with its own optional Notes Lock.',
            'PDF Manager & Reader imports documents safely via Android Storage Access Framework (OpenDocument) without requesting storage permissions.',
            'Stores and renders PDF files locally inside the private app sandbox with an optional dedicated PDF Lock.',
          ],
          androidApis: ['OpenDocument (SAF)', 'Room SQLite', 'Optional Notes Lock', 'Optional PDF Lock'],
          accentType: 'sky',
        },
        {
          id: 'native-app-lock',
          category: 'applock',
          index: '04',
          title: 'Play-Compliant Native App Lock',
          subtitle: 'On-device app protection without Accessibility Service or broad package queries',
          summary:
            'Lock selected installed apps behind a PIN or biometric prompt. Built specifically to comply with Google Play policies: it does NOT use AccessibilityService and does NOT request QUERY_ALL_PACKAGES.',
          technicalDetails: [
            'Uses Android Usage Access (UsageStatsManager) solely to detect when a protected app moves to the foreground.',
            'Uses Display Over Other Apps (SYSTEM_ALERT_WINDOW) to present the lock overlay and a visible Foreground Service notification for reliable protection.',
            'Discovers user-launchable apps via standard intent queries (ACTION_MAIN / CATEGORY_LAUNCHER) and supports local BiometricPrompt.',
            'All App Lock settings, PINs, and protected app lists remain 100% on-device and are strictly excluded from cloud backups.',
          ],
          androidApis: ['UsageStatsManager', 'SYSTEM_ALERT_WINDOW', 'Foreground Service', 'ACTION_MAIN / CATEGORY_LAUNCHER', 'BiometricPrompt'],
          accentType: 'emerald',
        },
        {
          id: 'drive-backup',
          category: 'backup',
          index: '05',
          title: 'Optional Google Drive Cloud Backup & Restore',
          subtitle: 'Offline by default; voluntary backups saved straight to your own Drive',
          summary:
            'Hidden Vault operates 100% offline by default. Internet permissions (INTERNET, ACCESS_NETWORK_STATE) are only exercised if you voluntarily open Google Drive Cloud Backup.',
          technicalDetails: [
            'Authenticates via Google Sign-In / Play Services Authorization requesting only narrow drive.file, userinfo.email, and userinfo.profile scopes.',
            'Backs up photos, videos, thumbnails, albums, notes, PDFs, Vault preferences, and encrypted lock credentials (App Lock data is always excluded).',
            'Saves directly into your own Google Drive inside "Hidden Vault Backups" as a readable JSON manifest (HiddenVault_<timestamp>_manifest.json) and full archive (HiddenVault_<timestamp>.zip).',
            'Supports one-tap restore from Google Drive and "Restore from File (.zip / Drive)" via Android OpenDocument picker (including legacy AES-256-GCM passphrase-encrypted .hvbackup files).',
          ],
          androidApis: ['drive.file Scope', 'userinfo.email & profile', 'OpenDocument (.zip / .hvbackup)', 'HTTPS Direct to User Drive'],
          accentType: 'sky',
        },
      ],
    },
    architecturePage: {
      kicker: 'Privacy & Data Architecture',
      title: 'Where data lives, exact Android permissions, and Google Drive transparency',
      subtitlePre: 'Hidden Vault (',
      subtitlePost:
        ') is built to minimize OS privileges and eliminate third-party data exposure. Every storage boundary and optional network call is documented below.',
      storageTitle: 'Local Storage & Cryptographic Boundaries',
      cards: [
        {
          tag: '01 · App Private Sandbox',
          title: 'Internal Files + Room SQLite',
          desc: 'Photos, videos, thumbnails, albums, notes, and PDFs are stored strictly inside Android’s private internal files directory and local Room database—inaccessible to public gallery apps and other installed apps.',
        },
        {
          tag: '02 · Credential Protection',
          title: 'Keystore AES-256-GCM',
          desc: 'Vault Lock, Calculator Disguise PIN, Notes Lock, and PDF Lock secrets are stored on-device as salted SHA-256 hashes encrypted at rest via Android Keystore (AES-256-GCM), backed by 30s–600s failed-attempt lockouts.',
        },
        {
          tag: '03 · OS Backup Prevention',
          title: 'allowBackup="false"',
          desc: 'Android OS Auto Backup is explicitly disabled in the app manifest so private vault media, local databases, and Keystore references never leak silently into automatic OS device backups.',
        },
      ],
      permTitle: 'Exact Android Permissions Matrix',
      permSubtitle: 'Audit every runtime/manifest capability used—and sensitive permissions intentionally excluded.',
      permFilters: [
        { id: 'all', label: 'All' },
        { id: 'Used', label: 'Used' },
        { id: 'Optional', label: 'Optional' },
        { id: 'Explicitly Excluded', label: 'Explicitly Excluded' },
      ],
      colApi: 'Android API / Permission',
      colPurpose: 'Purpose & Compliance Reason',
      colTrigger: 'Trigger / Scope',
      colStatus: 'Status',
      statusUsed: 'Used',
      statusOptional: 'Optional',
      statusExcluded: 'Excluded',
      permissions: [
        {
          permission: 'PickVisualMedia (Photo Picker) & OpenDocument (SAF)',
          purpose: 'User-initiated selection of photos, videos, PDFs, and backup archive files (.zip / .hvbackup).',
          scopeOrTrigger: 'Only when you tap Import or Restore from File',
          status: 'Used',
        },
        {
          permission: 'USE_BIOMETRIC (BiometricPrompt)',
          purpose: 'Optional on-device fingerprint or face unlock for Vault, Notes, PDFs, and App Lock.',
          scopeOrTrigger: 'Local hardware biometric prompt only; biometric data never leaves Android OS',
          status: 'Optional',
        },
        {
          permission: 'PACKAGE_USAGE_STATS (UsageStatsManager)',
          purpose: 'Detects when a user-selected protected app enters the foreground so App Lock can trigger.',
          scopeOrTrigger: 'Only when you explicitly enable App Lock and grant Usage Access',
          status: 'Optional',
        },
        {
          permission: 'SYSTEM_ALERT_WINDOW (Display Over Other Apps)',
          purpose: 'Renders the App Lock PIN / biometric overlay on top of a protected app.',
          scopeOrTrigger: 'Only when App Lock is enabled by the user',
          status: 'Optional',
        },
        {
          permission: 'FOREGROUND_SERVICE',
          purpose: 'Displays a visible system notification to keep on-device App Lock detection reliable.',
          scopeOrTrigger: 'Active only while App Lock monitoring is turned on',
          status: 'Optional',
        },
        {
          permission: 'INTERNET & ACCESS_NETWORK_STATE',
          purpose: 'Communicates directly with Google Play Services / Google Drive APIs for optional cloud backup & restore.',
          scopeOrTrigger: 'Used exclusively when you open and run Google Drive Cloud Backup',
          status: 'Optional',
        },
        {
          permission: 'READ_EXTERNAL_STORAGE / READ_MEDIA_IMAGES / READ_MEDIA_VIDEO',
          purpose: 'Broad device media scanning is never requested or needed.',
          scopeOrTrigger: 'Replaced completely by Android zero-permission Photo Picker',
          status: 'Explicitly Excluded',
        },
        {
          permission: 'AccessibilityService (BIND_ACCESSIBILITY_SERVICE)',
          purpose: 'Never declared or used for App Lock or screen reading.',
          scopeOrTrigger: 'Replaced by Play-compliant UsageStatsManager + SYSTEM_ALERT_WINDOW',
          status: 'Explicitly Excluded',
        },
        {
          permission: 'QUERY_ALL_PACKAGES',
          purpose: 'Broad app inventory permission is never declared.',
          scopeOrTrigger: 'Uses standard ACTION_MAIN / CATEGORY_LAUNCHER intent queries instead',
          status: 'Explicitly Excluded',
        },
        {
          permission: 'com.google.android.gms.permission.AD_ID',
          purpose: 'No Advertising ID, no ad SDKs, and no behavioral tracking.',
          scopeOrTrigger: '100% ad-free and tracker-free architecture',
          status: 'Explicitly Excluded',
        },
      ],
      oauthKicker: 'Google Drive OAuth Transparency',
      oauthTitle: 'Requested Google OAuth Scopes & Backup Format',
      oauthPolicyLink: 'Full OAuth Limited Use Policy',
      scopes: [
        {
          scope: 'https://www.googleapis.com/auth/drive.file',
          label: 'Per-file Drive access only',
          explanation:
            'Grants Hidden Vault access strictly to files and the "Hidden Vault Backups" folder created or opened by Hidden Vault itself. The app cannot list, read, or modify any other files in your Google Drive.',
        },
        {
          scope: 'https://www.googleapis.com/auth/userinfo.email',
          label: 'Connected account email display',
          explanation:
            'Used solely to display your currently connected Google account email inside the app’s Cloud Backup Settings screen so you know which Drive account receives your backups.',
        },
        {
          scope: 'https://www.googleapis.com/auth/userinfo.profile',
          label: 'Connected account display name',
          explanation:
            'Used solely to display your Google account profile name inside the Cloud Backup Settings UI. Neither email nor profile data is transmitted to any developer server.',
        },
      ],
      backupTitle: 'What Gets Backed Up & Folder Structure',
      backupDesc:
        'When you initiate a backup, Hidden Vault packages photos, videos, thumbnails, albums, notes, PDFs, Vault preferences, and encrypted lock credentials (excluding all App Lock data) directly into your own Google Drive inside "Hidden Vault Backups" as HiddenVault_<timestamp>_manifest.json and HiddenVault_<timestamp>.zip.',
      restoreTitle: 'Restore & File Recovery Compatibility',
      restoreDesc:
        'Restore with one tap directly from Google Drive, or select "Restore from File (.zip / Drive)" via Android’s system OpenDocument picker—supporting both modern .zip archives and legacy AES-256-GCM passphrase-encrypted .hvbackup files.',
    },
    privacyPage: {
      legalTag: 'Legal & Compliance',
      effectiveLabel: 'Effective',
      updatedLabel: 'Last Updated',
      copyUrl: 'Copy Policy URL',
      copiedUrl: 'URL Copied',
      printPdf: 'Print / PDF',
      title: 'Privacy Policy for Hidden Vault',
      introPre: 'This Privacy Policy governs the Android application ',
      introMid: 'Hidden Vault',
      introMid2: ' (Package ID: ',
      introPost:
        '), developed and maintained by the developer reachable at smbshojib74@gmail.com. This document fulfills Google Play Console Data Safety disclosures and Google Cloud OAuth App Verification requirements.',
      s1Title: '1. Core Privacy Commitment & Zero Developer Collection',
      s1P1: 'Hidden Vault is an offline-first Android privacy utility supporting Android 10 (API 29) through Android 16 (API 36). It is 100% free of advertisements and contains no ad SDKs, no Advertising ID (AD_ID), no behavioral analytics trackers, and no developer-owned backend servers.',
      s1P2: 'The developer does not collect, transmit, store, sell, rent, or have access to your photos, videos, notes, PDFs, passwords, PINs, App Lock lists, or Google account information on any developer-operated infrastructure.',
      s2Title: '2. Google Play Data Safety Summary',
      s2Col1: 'Data Category',
      s2Col2: 'Collected by Developer?',
      s2Col3: 'Shared with Third Parties?',
      s2Col4: 'Storage & Purpose',
      s2Rows: [
        {
          cat: 'Photos, Videos, Notes & PDFs',
          col: 'No',
          share: 'No',
          desc: 'Stored strictly offline in app-private internal storage and local Room SQLite database. Optional user-initiated backup goes solely to the user’s own Google Drive.',
        },
        {
          cat: 'Lock PINs & DOB Recovery',
          col: 'No',
          share: 'No',
          desc: 'Stored on-device as salted SHA-256 hashes encrypted via Android Keystore (AES-256-GCM). Vault credentials are included in optional user-owned Drive backups; App Lock data is never backed up.',
        },
        {
          cat: 'Google Account Email & Name',
          col: 'No (On-device UI only)',
          share: 'No',
          desc: 'Accessed via userinfo.email and userinfo.profile only when user signs in for Google Drive backup, strictly to display account identity in Settings.',
        },
        {
          cat: 'Installed Launchable App List & Foreground Usage',
          col: 'No',
          share: 'No',
          desc: 'Processed strictly on-device via ACTION_MAIN / CATEGORY_LAUNCHER and UsageStatsManager for Native App Lock. Excluded from all backups.',
        },
        {
          cat: 'Device Identifiers / AD_ID / Crash Analytics',
          col: 'No',
          share: 'No',
          desc: 'No Advertising ID, no ad networks, and no third-party analytics SDKs are present in the application.',
        },
      ],
      s3Title: '3. Local Storage, Security & OS Auto Backup',
      s3Items: [
        {
          bold: 'Private Internal Sandbox:',
          text: 'Imported photos, videos, thumbnails, custom albums, notes, checklist items, and PDF documents are stored offline inside Hidden Vault’s app-private internal files directory and local Room SQLite database, hidden from public gallery applications.',
        },
        {
          bold: 'On-Device Cryptographic Hashing:',
          text: 'Independent credentials for Vault Lock, Calculator Disguise PIN, optional Notes Lock, and optional PDF Lock are stored locally as salted SHA-256 hashes encrypted at rest via Android Keystore (AES-256-GCM).',
        },
        {
          bold: 'Biometric Authentication:',
          text: 'When enabled, fingerprint or face unlock uses Android’s local BiometricPrompt API. Biometric templates never leave the Android operating system’s secure hardware enclave and are never accessible to Hidden Vault.',
        },
        {
          bold: 'Android OS Auto Backup Disabled:',
          text: 'Hidden Vault sets android:allowBackup="false" in its manifest so private vault files, databases, and key material are never copied into automatic Android OS cloud backups.',
        },
        {
          bold: 'Explicit Export & Sharing Only:',
          text: 'Exporting a file copy back to shared device storage uses Android MediaStore; sharing uses temporary FileProvider URIs strictly when you explicitly tap Share.',
        },
      ],
      s4Title: '4. Android Permissions & System APIs',
      s4Items: [
        {
          bold: 'Zero-Permission Media & Document Import:',
          text: 'Photos and videos are imported via Android’s system Photo Picker (PickVisualMedia) or Android’s Share menu (ShareReceiverActivity). PDFs and local backup archives (.zip / .hvbackup) are imported via Android Storage Access Framework (OpenDocument). Hidden Vault never requests READ_EXTERNAL_STORAGE, READ_MEDIA_IMAGES, or READ_MEDIA_VIDEO.',
        },
        {
          bold: 'Play-Compliant Native App Lock:',
          text: 'If you voluntarily enable App Lock, Hidden Vault uses Android Usage Access (UsageStatsManager) to detect protected foreground apps, Display Over Other Apps (SYSTEM_ALERT_WINDOW) to display the lock screen overlay, a visible Foreground Service notification for reliable operation, and standard ACTION_MAIN / CATEGORY_LAUNCHER intent queries. Hidden Vault does not declare or use AccessibilityService and does not request QUERY_ALL_PACKAGES.',
        },
        {
          bold: 'Network Access:',
          text: 'INTERNET and ACCESS_NETWORK_STATE are dormant during normal offline vault usage and are invoked only if you open and run Google Drive Cloud Backup or Restore.',
        },
      ],
      s5Title: '5. Google Drive Cloud Backup & Google API User Data Policy (Limited Use)',
      s5Intro:
        'Google Drive Cloud Backup is completely optional. If you choose to connect your Google account via Google Sign-In / Play Services Authorization, Hidden Vault requests only the following minimal OAuth 2.0 scopes:',
      s5Scopes: [
        {
          scope: 'https://www.googleapis.com/auth/drive.file',
          note: '(Grants access strictly to the "Hidden Vault Backups" folder and backup files created or opened by Hidden Vault—never to unrelated files in your Drive.)',
        },
        {
          scope: 'https://www.googleapis.com/auth/userinfo.email',
          note: '(Displays the connected Google account email inside Cloud Backup Settings.)',
        },
        {
          scope: 'https://www.googleapis.com/auth/userinfo.profile',
          note: '(Displays the connected Google account name inside Cloud Backup Settings.)',
        },
      ],
      s5Transfer:
        'Direct User-to-Drive Transfer: Backed-up items (photos, videos, thumbnails, albums, notes, PDFs, Vault preferences, and encrypted lock credentials—strictly excluding App Lock settings, PINs, and protected app lists) are uploaded directly over HTTPS from your device into your own Google Drive folder "Hidden Vault Backups" as HiddenVault_<timestamp>_manifest.json and HiddenVault_<timestamp>.zip. Data never passes through any developer server.',
      s5LimitedTitle: 'Google API Services User Data Policy — Limited Use Disclosure:',
      s5LimitedPre:
        'Hidden Vault’s use and transfer to any other app of information received from Google APIs will adhere to the ',
      s5LimitedLink: 'Google API Services User Data Policy',
      s5LimitedPost: ', including the Limited Use requirements. Specifically:',
      s5LimitedBullets: [
        'Google Drive data (drive.file) and profile data (userinfo.email, userinfo.profile) are used exclusively to provide user-initiated backup, restore, and account-label display inside Hidden Vault.',
        'We do not transfer or sell Google user data to third parties, advertisers, or data brokers, nor do we use Google user data for serving ads, profiling, or training AI/ML models.',
        'Because Hidden Vault operates with zero developer servers, no human developer or external system reads or accesses your Google Drive backups.',
      ],
      s6Title: '6. Data Retention, User Control & Deletion',
      s6Intro:
        'Because all data resides under your control on your Android device and optionally in your own Google Drive, you may delete or revoke access at any time:',
      s6Items: [
        {
          bold: 'In-App Deletion:',
          text: 'Delete individual photos, videos, albums, notes, PDFs, or Google Drive backup entries directly within Hidden Vault.',
        },
        {
          bold: 'Complete Local Erasure:',
          text: 'Uninstalling Hidden Vault permanently deletes the app’s private internal sandbox and Room database from your device.',
        },
        {
          bold: 'Google Drive & OAuth Revocation:',
          text: 'You can sign out inside Hidden Vault Settings, delete the "Hidden Vault Backups" folder directly in Google Drive, or revoke Hidden Vault’s OAuth authorization at any time from your Google Account Security permissions page (myaccount.google.com/permissions).',
        },
      ],
      s7Title: '7. Children’s Privacy & Policy Updates',
      s7Body:
        'Hidden Vault is a general-audience privacy utility and does not knowingly collect personal information from children or any user on developer servers. If this Privacy Policy is updated to reflect new Android platform requirements or app features, the updated version will be published on this page with a revised "Last Updated" date.',
      s8Title: '8. Contact & Privacy Inquiries',
      s8Body:
        'If you have questions regarding this Privacy Policy, Google Drive OAuth permissions, or Google Play Data Safety compliance, contact the developer directly:',
      s8App: 'Application',
      s8Pkg: 'Package ID',
      s8Email: 'Developer Email',
    },
    termsPage: {
      kicker: 'Terms of Service & Help',
      title: 'Terms of Service and Frequently Asked Questions',
      subtitle:
        'Clear terms governing local vault usage, your responsibility for credentials and backups, and practical troubleshooting answers.',
      termsTitle: 'Terms of Service',
      effectivePrefix: 'Effective',
      terms: [
        {
          title: '01. Offline Utility & Local Ownership',
          body: 'Hidden Vault is provided as a local Android privacy tool. Because no developer servers store your vault contents or master PINs, you are solely responsible for maintaining your PIN, Date of Birth recovery setting, and any optional backups.',
        },
        {
          title: '02. Uninstallation & Disabled OS Auto Backup',
          body: 'To prevent unauthorized leakage, Android OS Auto Backup (android:allowBackup="false") is disabled. Uninstalling Hidden Vault or clearing app storage permanently deletes local vault files unless you have exported them or created a Google Drive / .zip backup beforehand.',
        },
        {
          title: '03. Optional Google Drive Integration',
          body: 'When you voluntarily connect Google Drive, backups are stored in your personal Google account subject to Google’s Terms of Service. App Lock settings, PINs, and protected app lists are strictly excluded from cloud backups and remain device-local.',
        },
        {
          title: '04. Lawful Personal Use & Support',
          body: 'You agree to use Hidden Vault only for lawful personal privacy and file organization in compliance with applicable laws. The app is provided "as is" without warranties of uninterrupted device availability. Support inquiries may be sent to smbshojib74@gmail.com.',
        },
      ],
      faqTitle: 'Help & Frequently Asked Questions',
      faqSubtitle: 'Filter by category or search specific permissions, file formats, and security features.',
      searchPlaceholder: 'Search FAQ (e.g. .hvbackup, PIN)',
      faqFilters: ['All', 'Security', 'Media & Files', 'App Lock', 'Google Drive'],
      faqFilterLabels: {
        All: 'All',
        Security: 'Security',
        'Media & Files': 'Media & Files',
        'App Lock': 'App Lock',
        'Google Drive': 'Google Drive',
      },
      emptyMsg: 'No matching questions found. Try clearing your filter or',
      emptyBtn: 'contact developer support',
      faqs: [
        {
          id: 'faq-1',
          category: 'Security',
          question: 'Does Hidden Vault open as a calculator first, or how does Calculator Disguise work?',
          answer:
            'Hidden Vault does not open into a calculator by default when you launch the app. Instead, inside the app in the top-right corner there is a quick Calculator button for sudden privacy: if someone comes near your screen, tap that button to immediately display a working calculator so others cannot tell it is a vault. Entering your secret Calculator Disguise PIN followed by "=" takes you right back into the app.',
        },
        {
          id: 'faq-2',
          category: 'Security',
          question: 'What happens if someone enters the wrong PIN repeatedly?',
          answer:
            'Hidden Vault enforces escalating failed-attempt lockouts ranging from 30 seconds up to 600 seconds on the device. If you forget your PIN, you can use the Date of Birth recovery mechanism configured during setup.',
        },
        {
          id: 'faq-3',
          category: 'Security',
          question: 'Why does Hidden Vault disable Android Auto Backup (allowBackup="false")?',
          answer:
            'Android OS Auto Backup automatically mirrors app data to Google cloud device backups. Disabling it explicitly with android:allowBackup="false" ensures that your private vault media, local Room database, and Android Keystore-encrypted credentials never leak unexpectedly.',
        },
        {
          id: 'faq-4',
          category: 'Media & Files',
          question: 'Why doesn’t Hidden Vault ask for Photos & Videos storage permissions?',
          answer:
            'Hidden Vault uses Android’s zero-permission system Photo Picker (PickVisualMedia), ShareReceiverActivity, and Storage Access Framework (OpenDocument) for PDFs. This ensures the app can only access the specific files you explicitly select—never your entire photo library.',
        },
        {
          id: 'faq-5',
          category: 'Media & Files',
          question: 'What happens to my vault files if I uninstall Hidden Vault?',
          answer:
            'Because files are stored inside the app’s private internal sandbox and Android OS Auto Backup is disabled, uninstalling Hidden Vault immediately and permanently wipes the local sandbox. Always export copies via MediaStore or create a Google Drive / .zip backup before uninstalling or switching phones.',
        },
        {
          id: 'faq-6',
          category: 'App Lock',
          question: 'Why does App Lock ask for Usage Access and Display Over Other Apps instead of Accessibility?',
          answer:
            'Hidden Vault’s App Lock is designed to be strictly Google Play compliant. Rather than abusing AccessibilityService or requesting QUERY_ALL_PACKAGES, it uses UsageStatsManager to detect protected foreground apps, ACTION_MAIN / CATEGORY_LAUNCHER queries to list launchable apps, a visible Foreground Service notification, and SYSTEM_ALERT_WINDOW to display the lock screen.',
        },
        {
          id: 'faq-7',
          category: 'App Lock',
          question: 'Are my App Lock settings and protected apps included in Google Drive backups?',
          answer:
            'No. All App Lock settings, PINs, and protected app lists remain 100% on your device and are strictly excluded from cloud backups.',
        },
        {
          id: 'faq-8',
          category: 'Google Drive',
          question: 'Can the developer see my Google Drive files or backups?',
          answer:
            'No. Hidden Vault has zero developer-owned backend servers. Backups are uploaded directly over HTTPS from your phone to your personal Google Drive folder ("Hidden Vault Backups") as HiddenVault_<timestamp>_manifest.json and HiddenVault_<timestamp>.zip using the narrow drive.file scope.',
        },
        {
          id: 'faq-9',
          category: 'Google Drive',
          question: 'What backup file formats can I restore from?',
          answer:
            'You can perform a one-tap restore directly from Google Drive, or choose "Restore from File (.zip / Drive)" via Android’s OpenDocument picker. Hidden Vault supports both modern .zip backup archives and legacy AES-256-GCM passphrase-encrypted .hvbackup files.',
        },
      ],
    },
    contactPage: {
      kicker: 'Contact & Developer Support',
      title: 'Direct developer support with zero third-party ticketing trackers',
      subtitle:
        'Because Hidden Vault does not run backend servers or telemetry databases, support goes directly to the developer via email.',
      emailCardTitle: 'Developer Support Email',
      copyBtn: 'Copy Address',
      copiedBtn: 'Copied Email',
      openMailBtn: 'Open Email App',
      tipsTitle: 'Helpful Info to Include',
      tips: [
        'Your Android version (Android 10–16) and device model.',
        'Which module is affected (Vault Media, Calculator Disguise, Notes/PDFs, App Lock, or Google Drive Restore).',
        'Never email sensitive vault photos, PINs, or backup archives—developer support cannot decrypt or recover lost local PINs without your on-device Date of Birth recovery.',
      ],
      formTitle: 'Compose Support Message',
      formSubtitle: 'Formats your inquiry locally and opens your email client addressed to smbshojib74@gmail.com.',
      topicLabel: 'Topic',
      topics: [
        'General Support & Bug Report',
        'Google Drive Backup & Restore (.zip / .hvbackup)',
        'Play-Compliant App Lock & Permissions',
        'Privacy Policy & Data Safety Inquiry',
      ],
      osLabel: 'Android Version',
      emailLabel: 'Your Email (Optional)',
      emailPlaceholder: 'you@example.com',
      detailsLabel: 'Details',
      detailsPlaceholder: 'Describe your question, device behavior, or feedback...',
      errEmail: 'Please enter a valid reply email address or leave it blank.',
      errMsg: 'Please include at least 10 characters describing your question or issue.',
      successPre: 'Support draft prepared. If your email app did not open automatically,',
      successLink: 'click here to launch mailto',
      submitBtn: 'Send via Email Client',
    },
  },

  bn: {
    routeTitles: {
      '/': 'Hidden Vault — অ্যান্ড্রয়েডের জন্য অফলাইন-প্রথম প্রাইভেসি ভল্ট',
      '/features': 'ফিচারসমূহ — Hidden Vault',
      '/architecture': 'প্রাইভেসি ও ডেটা আর্কিটেকচার — Hidden Vault',
      '/privacy-policy': 'গোপনীয়তা নীতি (Privacy Policy) — Hidden Vault',
      '/terms': 'শর্তাবলী ও প্রশ্নোত্তর — Hidden Vault',
      '/contact': 'যোগাযোগ ও সাপোর্ট — Hidden Vault',
    },
    nav: {
      home: 'হোম',
      features: 'ফিচার',
      architecture: 'আর্কিটেকচার',
      privacyPolicy: 'প্রাইভেসি পলিসি',
      termsFaq: 'শর্ত ও FAQ',
      supportBtn: 'সাপোর্ট',
      openMenu: 'নেভিগেশন মেনু খুলুন',
      closeMenu: 'নেভিগেশন মেনু বন্ধ করুন',
    },
    themeBar: {
      platform: 'Android 10 (API 29) – Android 16 (API 36)',
      tagline: 'বিজ্ঞাপনমুক্ত · ট্র্যাকারমুক্ত · ডিফল্টভাবে অফলাইন',
      dark: 'ডার্ক',
      light: 'লাইট',
      english: 'English',
      bangla: 'বাংলা',
      colorThemeLabel: 'রঙের থিম',
      languageLabel: 'ভাষা নির্বাচন',
    },
    footer: {
      description:
        'ব্যক্তিগত ছবি-ভিডিও, এনক্রিপ্টেড পাসওয়ার্ড, প্রাইভেট নোটস, পিডিএফ এবং Google Play অনুমোদিত App Lock-এর জন্য একটি অফলাইন-প্রথম অ্যান্ড্রয়েড প্রাইভেসি অ্যাপ।',
      packageLabel: 'প্যাকেজ',
      supportLabel: 'সাপোর্ট',
      col1Title: 'অ্যাপ ও স্বচ্ছতা',
      col2Title: 'আইনি নীতি ও সহায়তা',
      linkHome: 'হোম',
      linkFeatures: 'ফিচারসমূহ',
      linkArchitecture: 'প্রাইভেসি ও ডেটা আর্কিটেকচার',
      linkPrivacy: 'গোপনীয়তা নীতি (Play ও OAuth কমপ্লায়েন্ট)',
      linkTerms: 'ব্যবহারের শর্তাবলী ও প্রশ্নোত্তর',
      linkContact: 'যোগাযোগ ও ডেভেলপার সাপোর্ট',
      copyrightSuffix: 'Hidden Vault · শূন্য বিজ্ঞাপন · শূন্য অ্যানালিটিক্স ট্র্যাকার · শূন্য ডেভেলপার সার্ভার',
      switchToLight: 'লাইট মোডে যান',
      switchToDark: 'ডার্ক মোডে যান',
    },
    home: {
      kicker1: 'অ্যান্ড্রয়েড প্রাইভেসি ইউটিলিটি',
      kicker2: 'Android 10 (API 29) – Android 16 (API 36)',
      kicker3: 'বিজ্ঞাপন ও ট্র্যাকারমুক্ত',
      heroTitle: 'ব্যক্তিগত ছবি, নোটস, পিডিএফ এবং অ্যাপ লক—সবই থাকবে শুধু আপনার ফোনে।',
      heroDesc:
        'Hidden Vault কোনো স্টোরেজ পারমিশন ছাড়াই অ্যান্ড্রয়েডের সিস্টেম পিকার ও Keystore AES-256-GCM এনক্রিপশনের মাধ্যমে আপনার ফাইলগুলো অফলাইনে প্রাইভেট স্যান্ডবক্সে সুরক্ষিত রাখে—সাথে ঐচ্ছিকভাবে নিজের Google Drive-এ ব্যাকআপের সুবিধা।',
      ctaPrimary: 'প্রাইভেসি আর্কিটেকচার দেখুন',
      ctaSecondary: 'গোপনীয়তা নীতি পড়ুন',
      stat1Desc: 'Android Keystore + salted SHA-256',
      stat2Title: '০ সার্ভার',
      stat2Desc: 'কোনো ব্যাকএন্ড, AD_ID বা অ্যানালিটিক্স নেই',
      stat3Desc: 'শুধু অ্যাপ-নির্মিত ফাইলের সীমিত Drive স্কোপ',
      heroImgCaption: 'অফলাইন প্রাইভেট স্যান্ডবক্স · android:allowBackup="false"',
      highlightsKicker: 'মূল সুবিধাসমূহ',
      highlightsTitle: 'অ্যান্ড্রয়েড স্যান্ডবক্সের নিরাপত্তায় নির্মিত পাঁচটি কার্যকর মডিউল',
      viewAllSpecs: 'সব মডিউল বিবরণ দেখুন',
      bento1Tag: '০১ · মিডিয়া ভল্ট',
      bento1Title: 'জিরো-পারমিশন ফটো ও ভিডিও ভল্ট',
      bento1DescPre: 'অ্যান্ড্রয়েডের সিস্টেম ফটো পিকার (PickVisualMedia) বা শেয়ার মেনু (ShareReceiverActivity) দিয়ে ফাইল ইমপোর্ট করে—কখনোই ',
      bento1DescMid: 'READ_EXTERNAL_STORAGE বা READ_MEDIA_*',
      bento1DescPost: ' চায় না। এতে কাস্টম অ্যালবাম, ফেভারিট, সার্চ, সর্টিং, ফুল-স্ক্রিন ভিউয়ার ও বিল্ট-ইন ফটো এডিটর (ক্রপ, রোটেট, ফিল্টার) রয়েছে।',
      bento1Sub1Title: 'প্রাইভেট ইন্টারনাল স্টোরেজ',
      bento1Sub1Desc: 'অ্যাপের নিজস্ব ফাইল ডিরেক্টরি ও Room SQLite ডেটাবেস, যা পাবলিক গ্যালারি থেকে সম্পূর্ণ লুকানো।',
      bento1Sub2Title: 'নিয়ন্ত্রিত এক্সপোর্ট ও শেয়ার',
      bento1Sub2Desc: 'ফোনে কপি এক্সপোর্ট করতে MediaStore এবং শুধুমাত্র আপনি Share চাপলে অস্থায়ী FileProvider URI ব্যবহার হয়।',
      bento2Tag: '০২ · বহু-স্তরীয় নিরাপত্তা',
      bento2Title: 'ভল্ট, নোটস ও পিডিএফের জন্য আলাদা লক',
      bento2Desc:
        'Android Keystore (AES-256-GCM) ও salted SHA-256 হ্যাশে ডিভাইসেই সংরক্ষিত পাসওয়ার্ড; নিউমেরিক পিন অটো-আনলক, BiometricPrompt, জন্মতারিখ রিকভারি ও ৩০–৬০০ সেকেন্ড লকআউট সুবিধা।',
      bento3Tag: '০৩ · ক্যালকুলেটর ছদ্মবেশ',
      bento3Title: 'কার্যকর ক্যালকুলেটর ডিসগাইজ মোড',
      bento3Desc:
        'বাইরে থেকে দেখতে এবং কাজ করতে ঠিক সাধারণ ক্যালকুলেটরের মতো। আপনার গোপন পিন লিখে "=" বাটনে চাপ দিলেই প্রাইভেট ভল্ট খুলে যাবে।',
      bento4Tag: '০৪ · প্লে-কমপ্লায়েন্ট অ্যাপ লক',
      bento4Title: 'Accessibility ছাড়াই অন-ডিভাইস অ্যাপ লক',
      bento4Desc:
        'নির্বাচিত অ্যাপ লক করতে UsageStatsManager, SYSTEM_ALERT_WINDOW, দৃশ্যমান Foreground Service নোটিফিকেশন, ACTION_MAIN / CATEGORY_LAUNCHER ও লোকাল BiometricPrompt ব্যবহার করে। কখনোই AccessibilityService বা QUERY_ALL_PACKAGES চায় না এবং ক্লাউড ব্যাকআপে যুক্ত হয় না।',
      bento5Tag: '০৫ · নোটস ও পিডিএফ',
      bento5Title: 'অফলাইন নোটস ও পিডিএফ রিডার',
      bento5Desc:
        'রিচ নোটস, চেকলিস্ট, অটো-সেভ, পিন, টেক্সট ফরম্যাটিং ও মিডিয়া সংযুক্তি; পাশাপাশি OpenDocument (SAF) দিয়ে অফলাইন পিডিএফ রিডিং ও আলাদা লক।',
      bento6Tag: '০৬ · নিজের ড্রাইভে ব্যাকআপ',
      bento6Title: 'ঐচ্ছিক Google Drive সিঙ্ক',
      bento6Desc:
        'সংকীর্ণ drive.file স্কোপ ব্যবহার করে আপনার ব্যক্তিগত "Hidden Vault Backups" ফোল্ডারে .json ম্যানিফেস্ট ও .zip আর্কাইভ সংরক্ষণ করে।',
      disguiseKicker: 'তাৎক্ষণিক প্রাইভেসি সুইচ',
      disguiseTitle: 'কর্নারের এক ট্যাপেই সাধারণ ক্যালকুলেটর পর্দা। ভেতরে সুরক্ষিত ভল্ট।',
      disguiseDesc:
        'Hidden Vault প্রথমবার খোলার সময় স্বয়ংক্রিয়ভাবে ক্যালকুলেটর হিসেবে চালু হয় না। বরং নিরাপত্তার জন্য অ্যাপের ভেতরের ডান পাশের উপরের কর্নারে একটি ক্যালকুলেটর বাটন রয়েছে: কেউ পাশে চলে এলে সাথে সাথে ওই বাটনে চাপ দিয়ে কাজ করা যায় এমন সাধারণ ক্যালকুলেটর দেখাতে পারবেন, যাতে কেউ বুঝতে না পারে এটি একটি প্রাইভেট ভল্ট। পরে আপনার নির্দিষ্ট পাসওয়ার্ড (PIN) লিখে "=" চাপলেই আবার ভল্টে ফিরে আসবেন।',
      spec1Label: 'পাসওয়ার্ড সংরক্ষণ',
      spec1Val: 'Salted SHA-256 + Keystore AES-256-GCM',
      spec2Label: 'আনলক পদ্ধতি',
      spec2Val: 'Calculator PIN · Numeric PIN · BiometricPrompt',
      spec3Label: 'ভুল চেষ্টার সুরক্ষা',
      spec3Val: 'ক্রমবর্ধমান লকআউট (৩০সে থেকে ৬০০সে) + DOB রিকভারি',
    },
    howItWorks: {
      kicker: 'Hidden Vault যেভাবে কাজ করে',
      title: 'ইমপোর্ট থেকে ঐচ্ছিক Drive ব্যাকআপ পর্যন্ত ৪টি স্বচ্ছ ধাপ',
      subtitle:
        'অ্যান্ড্রয়েড সিস্টেম API, লোকাল স্টোরেজ আইসোলেশন এবং ঐচ্ছিক Google Drive অনুমোদন কীভাবে কাজ করে তা দেখতে প্রতিটি ধাপে ক্লিক করুন।',
      stagePrefix: 'ধাপ',
      stageMiddle: '/ ০৪',
      stageTag: 'অ্যান্ড্রয়েড আর্কিটেকচার ফ্লো',
      mechanismLabel: 'সিস্টেম মেকানিজম',
      storageLabel: 'স্টোরেজ সীমানা',
      steps: [
        {
          step: '01',
          title: 'জিরো-পারমিশন ইমপোর্ট',
          headline: 'অ্যান্ড্রয়েড সিস্টেম পিকার দিয়ে নিরাপদে ফাইল নির্বাচন',
          description:
            'PickVisualMedia বা Share মেনু (ShareReceiverActivity) দিয়ে ছবি-ভিডিও এবং OpenDocument দিয়ে পিডিএফ যোগ করুন। Hidden Vault কখনোই আপনার পুরো ডিভাইস স্টোরেজ স্ক্যান করে না।',
          mechanism: 'সিস্টেম-স্কোপড URI হ্যান্ডঅফ (PickVisualMedia / OpenDocument)',
          storageLocation: 'অস্থায়ী পিকার অ্যাক্সেস → প্রাইভেট অ্যাপ স্যান্ডবক্সে কপি',
          permissionNote: 'কোনো ব্রড স্টোরেজ পারমিশন চাওয়া হয় না',
        },
        {
          step: '02',
          title: 'স্যান্ডবক্স ও Keystore লক',
          headline: 'ফাইল থাকবে অফলাইনে; পাসওয়ার্ড থাকবে হার্ডওয়্যার-এনক্রিপ্টেড',
          description:
            'ইমপোর্ট করা মিডিয়া, নোটস ও পিডিএফ অ্যাপের প্রাইভেট ইন্টারনাল ফাইল ডিরেক্টরি ও Room ডেটাবেসে থাকে। লক পিনগুলো Android Keystore AES-256-GCM দিয়ে এনক্রিপ্টেড salted SHA-256 হ্যাশ হিসেবে সংরক্ষিত হয়।',
          mechanism: 'অ্যাপ-প্রাইভেট ইন্টারনাল স্টোরেজ + Android Keystore AES-256-GCM',
          storageLocation: 'শুধু ডিভাইসের অভ্যন্তরীণ স্যান্ডবক্স (allowBackup="false")',
          permissionNote: 'পাবলিক গ্যালারি ও OS অটো-ব্যাকআপ থেকে সম্পূর্ণ লুকানো',
        },
        {
          step: '03',
          title: 'কুইক ক্যালকুলেটর ডিসগাইজ ও অ্যাপ লক',
          headline: 'অ্যাপের ডান পাশের কর্নার বাটন দিয়ে তাৎক্ষণিক ক্যালকুলেটর মোড',
          description:
            'অ্যাপটি প্রথমে ক্যালকুলেটর হিসেবে খোলে না—বরং অ্যাপের ভেতর ডান পাশের কর্নারে একটি ক্যালকুলেটর অপশন থাকে। কেউ কাছে এলে তাতে চাপ দিয়ে সাধারণ ক্যালকুলেটর দেখাতে পারবেন, আর নির্দিষ্ট PIN + "=" দিলে আবার ভল্টে ফিরবেন। চাইলে UsageStatsManager ও SYSTEM_ALERT_WINDOW দিয়ে ডিভাইসের অন্য অ্যাপও লক করতে পারবেন।',
          mechanism: 'লোকাল BiometricPrompt + Play-কমপ্লায়েন্ট Usage Access ওভারলে',
          storageLocation: 'App Lock নিয়ম ১০০% ডিভাইসে থাকে (ব্যাকআপ হয় না)',
          permissionNote: 'AccessibilityService ও QUERY_ALL_PACKAGES ছাড়াই',
        },
        {
          step: '04',
          title: 'ঐচ্ছিক ব্যক্তিগত Drive ব্যাকআপ',
          headline: 'চাইলে সরাসরি নিজের Google Drive-এ ব্যাকআপ সংরক্ষণ',
          description:
            'আপনি স্বেচ্ছায় সাইন ইন করলে কেবল narrow drive.file স্কোপ ব্যবহার করে HTTPS-এর মাধ্যমে সরাসরি আপনার নিজের "Hidden Vault Backups" ফোল্ডারে ব্যাকআপ জমা হয়—কোনো ডেভেলপার সার্ভারে যায় না।',
          mechanism: 'Google Play Services Auth + drive.file REST আপলোড',
          storageLocation: 'My Drive → Hidden Vault Backups (.json ম্যানিফেস্ট + .zip)',
          permissionNote: 'শূন্য ডেভেলপার সার্ভার; যেকোনো সময় OAuth বাতিলযোগ্য',
        },
      ],
    },
    calculatorDemo: {
      title: 'ইন্টারেক্টিভ ক্যালকুলেটর ডিসগাইজ প্রিভিউ',
      subtitlePre: 'সাধারণ হিসাব করে দেখুন, অথবা আপনার সেট করা পিন দিয়ে',
      subtitleMid: '=',
      subtitlePost: 'চাপ দিন, খুলে যাবে',
      lockBtn: 'ক্যালকুলেটরে যান',
      modeTag: 'ক্যালকুলেটর মোড · কুইক কর্নার সুইচ',
      unlockedStatus: 'ভল্ট আনলক হয়েছে (Keystore AES-256-GCM যাচাইকৃত)',
      unlockedDesc:
        'Hidden Vault-এর ভেতরে প্রতিটি ফাইল আলাদা লকসহ অ্যাপের নিজস্ব প্রাইভেট স্যান্ডবক্সে সুরক্ষিত থাকে।',
      item1: 'ফটো ও ভিডিও ভল্ট',
      item1Tag: 'স্যান্ডবক্স',
      item2: 'নোটস ও পিডিএফ রিডার',
      item2Tag: 'ঐচ্ছিক লক',
      item3: 'নেটিভ অ্যাপ লক',
      item3Tag: 'অন-ডিভাইস',
    },
    dataFlow: {
      kicker: 'ডেটা প্রবাহের স্বচ্ছতা',
      title: 'আপনার ডেটা কোথায় যায়',
      subtitle:
        'ফাইল, এনক্রিপশন কী এবং ঐচ্ছিক Google Drive ব্যাকআপ কোথায় সংরক্ষিত হয় তা দেখতে নিচের যেকোনো কার্ডে ক্লিক করুন।',
      pathLeft: 'অ্যান্ড্রয়েড প্রাইভেট স্যান্ডবক্স',
      pathArrow: '──(HTTPS · ঐচ্ছিক drive.file)──▶',
      pathMid: 'আপনার Google Drive (“Hidden Vault Backups”)',
      pathRight: 'ডেভেলপার সার্ভার: নেই (০ বাইট)',
      zones: [
        {
          id: 'device',
          badge: 'ডিফল্ট',
          title: 'আপনার ফোনে (ডিফল্ট / অফলাইন)',
          tag: 'প্রাথমিক স্টোরেজ · ১০০% লোকাল',
          summary:
            'ডিফল্টভাবে Hidden Vault ইন্টারনেট ব্যবহার করে না। ইমপোর্ট করা সব ছবি, ডকুমেন্ট ও লক তথ্য আপনার ডিভাইসের বিচ্ছিন্ন প্রাইভেট স্যান্ডবক্সেই থাকে।',
          items: [
            {
              label: 'ফটো, ভিডিও, নোটস, পিডিএফ ও অ্যালবাম',
              destination: 'অ্যাপ প্রাইভেট স্যান্ডবক্স (ইন্টারনাল ফাইল ডিরেক্টরি + লোকাল Room SQLite ডেটাবেস)',
            },
            {
              label: 'ভল্ট পিন, ক্যালকুলেটর পিন, নোটস লক ও পিডিএফ লক',
              destination: 'Android Keystore (AES-256-GCM) দ্বারা এনক্রিপ্টেড salted SHA-256 হ্যাশ',
            },
            {
              label: 'নেটিভ App Lock সেটিংস, পিন ও সুরক্ষিত অ্যাপ তালিকা',
              destination: 'সম্পূর্ণভাবে অন-ডিভাইস — ক্লাউড ব্যাকআপ ও OS Auto Backup থেকে বাদ দেওয়া',
            },
          ],
        },
        {
          id: 'drive',
          badge: 'ঐচ্ছিক',
          title: 'আপনার ব্যক্তিগত Google Drive (শুধু ঐচ্ছিক ব্যাকআপ)',
          tag: 'ব্যবহারকারী-নিয়ন্ত্রিত · সংকীর্ণ drive.file স্কোপ',
          summary:
            'কেবল আপনি স্বেচ্ছায় Cloud Backup খুলে Google দিয়ে সাইন ইন করলে HTTPS-এর মাধ্যমে সরাসরি আপনার ফোনের ডেটা আপনার নিজের Google Drive-এ যায়।',
          items: [
            {
              label: 'ব্যাকআপ ফোল্ডারের অবস্থান',
              destination: 'My Drive → Hidden Vault Backups (শুধু drive.file দিয়ে তৈরি ও অ্যাক্সেসকৃত)',
            },
            {
              label: 'তৈরিকৃত ব্যাকআপ ফাইল',
              destination: 'HiddenVault_<timestamp>_manifest.json + HiddenVault_<timestamp>.zip',
            },
            {
              label: 'Google অ্যাকাউন্ট তথ্য',
              destination: 'userinfo.email ও userinfo.profile শুধু Settings-এ দেখানোর জন্য; App Lock ডেটা বাদ থাকে',
            },
          ],
        },
        {
          id: 'servers',
          badge: 'শূন্য',
          title: 'ডেভেলপার সার্ভার',
          tag: 'শূন্য ডেটা সংগ্রহ · কোনো সার্ভার নেই',
          summary:
            'Hidden Vault-এর ডেভেলপারের কোনো নিজস্ব ব্যাকএন্ড সার্ভার নেই। আপনার ছবি, নোট, পিডিএফ, ইমেইল বা ব্যাকআপ ফাইল কখনোই কোনো ডেভেলপার সার্ভারে যায় না।',
          items: [
            {
              label: 'ডেভেলপার কর্তৃক সংগৃহীত ডেটা',
              destination: '০ বাইট সংগৃহীত, শূন্য টেলিমেট্রি, শূন্য অ্যানালিটিক্স ট্র্যাকার',
            },
            {
              label: 'বিজ্ঞাপন ও ট্র্যাকিং SDK',
              destination: 'শূন্য অ্যাড SDK, শূন্য Advertising ID (AD_ID), কোনো তৃতীয় পক্ষের সাথে শেয়ারিং নেই',
            },
            {
              label: 'Android OS Auto Backup',
              destination: 'স্পষ্টভাবে নিষ্ক্রিয় (android:allowBackup="false") যাতে OS ব্যাকআপে ডেটা লিক না হয়',
            },
          ],
        },
        {
          id: 'control',
          badge: 'নিয়ন্ত্রণ',
          title: 'ব্যবহারকারীর নিয়ন্ত্রণ ও মুছে ফেলা',
          tag: 'সম্পূর্ণ মালিকানা ও প্রত্যাহারযোগ্য',
          summary:
            'আপনার ডিভাইস ও Drive-এর প্রতিটি কপির পূর্ণ নিয়ন্ত্রণ আপনার হাতে। যেকোনো সময় ফাইল, ব্যাকআপ বা OAuth অ্যাক্সেস মুছে ফেলতে পারেন।',
          items: [
            {
              label: 'অ্যাপের ভেতর থেকে ফাইল ও ব্যাকআপ ডিলিট',
              destination: 'অ্যাপ থেকেই যেকোনো ছবি, ভিডিও, নোট, পিডিএফ বা Drive ব্যাকআপ সরাসরি মুছে ফেলুন',
            },
            {
              label: 'সম্পূর্ণ লোকাল ডেটা মুছে ফেলা',
              destination: 'Hidden Vault আনইনস্টল করলেই ফোনের লোকাল প্রাইভেট স্যান্ডবক্স সম্পূর্ণ মুছে যায়',
            },
            {
              label: 'Google Drive ও OAuth অ্যাক্সেস বাতিল',
              destination: 'অ্যাপে Sign Out করুন, Drive থেকে ফোল্ডার ডিলিট করুন, বা Google Account থেকে অ্যাক্সেস রিভোক করুন',
            },
          ],
        },
      ],
    },
    featuresPage: {
      kicker: 'ফিচার ও মডিউল বিবরণ',
      title: 'Hidden Vault-এর প্রতিটি মডিউলের নির্ভুল প্রযুক্তিগত বিবরণ',
      subtitle:
        'কোনো অতিরঞ্জিত দাবি বা কাল্পনিক ফিচার নেই। নিচে অ্যাপের প্রতিটি মডিউলের প্রকৃত কার্যকারিতা ও Android API বিবরণ দেওয়া হলো।',
      filters: [
        { id: 'all', label: 'সব মডিউল' },
        { id: 'media', label: 'মিডিয়া ভল্ট' },
        { id: 'security', label: 'নিরাপত্তা ও ডিসগাইজ' },
        { id: 'documents', label: 'নোটস ও পিডিএফ' },
        { id: 'applock', label: 'অ্যাপ লক' },
        { id: 'backup', label: 'ক্লাউড ব্যাকআপ' },
      ],
      modulePrefix: 'মডিউল',
      apisLabel: 'ব্যবহৃত Android API ও মেকানিজম',
      detailsLabel: 'নিশ্চিতকৃত বৈশিষ্ট্য ও কার্যপ্রণালী',
      ctaTitle: 'সঠিক Android পারমিশন ও Google Drive OAuth স্কোপ দেখুন',
      ctaDesc:
        'কোন কোন পারমিশন ব্যবহৃত হয়, কোনগুলো বর্জন করা হয়েছে এবং ডেটা কোথায় যায় তা বিস্তারিত দেখুন।',
      ctaBtn: 'প্রাইভেসি ও ডেটা আর্কিটেকচার',
      modules: [
        {
          id: 'media-vault',
          category: 'media',
          index: '01',
          title: 'প্রাইভেট ফটো ও ভিডিও ভল্ট + গ্যালারি',
          subtitle: 'জিরো-পারমিশন মিডিয়া ইমপোর্ট এবং বিচ্ছিন্ন স্যান্ডবক্স স্টোরেজ',
          summary:
            'অ্যান্ড্রয়েডের সিস্টেম Photo Picker (PickVisualMedia) বা Share মেনু (ShareReceiverActivity) দিয়ে ফটো ও ভিডিও ইমপোর্ট করুন। Hidden Vault কখনোই READ_EXTERNAL_STORAGE, READ_MEDIA_IMAGES বা READ_MEDIA_VIDEO পারমিশন চায় না।',
          technicalDetails: [
            'ইমপোর্ট করা ফাইলগুলো অ্যাপের প্রাইভেট ইন্টারনাল স্যান্ডবক্সে (অ্যাপ-প্রাইভেট ফাইল ডিরেক্টরি + লোকাল Room SQLite ডেটাবেস) অফলাইনে সংরক্ষণ করে, যা পাবলিক গ্যালারিতে দেখা যায় না।',
            'কাস্টম অ্যালবাম, ফেভারিট, তাৎক্ষণিক সার্চ ও সর্টিংয়ের মাধ্যমে মিডিয়া গুছিয়ে রাখার সুবিধা।',
            'ফুল-স্ক্রিন মিডিয়া ভিউয়ার এবং ক্রপ, রোটেট ও কালার অ্যাডজাস্টমেন্ট/ফিল্টারসহ বিল্ট-ইন ফটো এডিটর।',
            'ফোনে কপি এক্সপোর্ট করতে Android MediaStore এবং শুধুমাত্র ব্যবহারকারী Share চাপলে অস্থায়ী FileProvider URI ব্যবহার হয়।',
          ],
          androidApis: ['PickVisualMedia', 'ShareReceiverActivity', 'Room SQLite', 'MediaStore (Export)', 'FileProvider (Share)'],
          accentType: 'violet',
        },
        {
          id: 'security-disguise',
          category: 'security',
          index: '02',
          title: 'বহু-স্তরীয় নিরাপত্তা ও ক্যালকুলেটর ডিসগাইজ',
          subtitle: 'হার্ডওয়্যার-সমর্থিত Keystore এনক্রিপশন ও কার্যকর ছদ্মবেশী ইন্টারফেস',
          summary:
            'Vault Lock, Calculator Disguise PIN, ঐচ্ছিক Notes Lock ও ঐচ্ছিক PDF Lock-এর জন্য আলাদা আলাদা লক সেট করুন। সব পিন ডিভাইসেই Android Keystore (AES-256-GCM) দ্বারা এনক্রিপ্টেড salted SHA-256 হ্যাশ হিসেবে থাকে।',
          technicalDetails: [
            'নিউমেরিক পিন অটো-আনলক এবং ডিভাইস-ভিত্তিক BiometricPrompt (ফিঙ্গারপ্রিন্ট/ফেস আনলক) সমর্থন করে।',
            'জন্মতারিখ (DOB) রিকভারি এবং ভুল পিন দিলে ৩০ সেকেন্ড থেকে ৬০০ সেকেন্ড পর্যন্ত ক্রমবর্ধমান লকআউট ব্যবস্থা।',
            'অ্যাপের ভেতর ডান পাশের উপরের কর্নারে কুইক ক্যালকুলেটর ডিসগাইজ বাটন রয়েছে: অ্যাপটি প্রথমে ক্যালকুলেটর হিসেবে খোলে না, তবে কেউ সামনে চলে এলে কর্নারের বাটনে চাপ দিয়ে সাধারণ ক্যালকুলেটর দেখানো যায় এবং নির্দিষ্ট পিন লিখে "=" চাপলে আবার ভল্টে ফেরা যায়।',
            'স্বয়ংক্রিয় OS ব্যাকআপে যাতে ভল্ট ফাইল বা এনক্রিপশন কী লিক না হয় সেজন্য android:allowBackup="false" নির্ধারিত রয়েছে।',
          ],
          androidApis: ['Android Keystore (AES-256-GCM)', 'Salted SHA-256', 'BiometricPrompt', 'android:allowBackup="false"'],
          accentType: 'violet',
        },
        {
          id: 'notes-pdf',
          category: 'documents',
          index: '03',
          title: 'প্রাইভেট নোটস ও অফলাইন পিডিএফ ম্যানেজার',
          subtitle: 'লোকাল রিচ-টেক্সট নোট, চেকলিস্ট ও স্যান্ডবক্সড পিডিএফ রিডার',
          summary:
            'উভয় মডিউলের জন্য আলাদা ঐচ্ছিক লক সুরক্ষাসহ অ্যাপ স্যান্ডবক্সের ভেতরে সম্পূর্ণ অফলাইনে ব্যক্তিগত নোট ও পিডিএফ ডকুমেন্ট সংরক্ষণ ও পরিচালনা করুন।',
          technicalDetails: [
            'Notes Vault-এ অটো-সেভ টগল, পিনিং, টেক্সট ফরম্যাটিং (bold, italic, underline), চেকলিস্ট এবং মিডিয়া অ্যাটাচমেন্ট সুবিধা রয়েছে।',
            'আলাদা Notes Lock দিয়ে নোটস সেকশন সুরক্ষিত রাখার সুযোগ।',
            'কোনো স্টোরেজ পারমিশন ছাড়াই Android Storage Access Framework (OpenDocument) দিয়ে পিডিএফ ইমপোর্ট করা যায়।',
            'প্রাইভেট স্যান্ডবক্সের ভেতর অফলাইনে পিডিএফ সংরক্ষণ ও পড়ার সুবিধা (ঐচ্ছিক PDF Lock সহ)।',
          ],
          androidApis: ['OpenDocument (SAF)', 'Room SQLite', 'Optional Notes Lock', 'Optional PDF Lock'],
          accentType: 'sky',
        },
        {
          id: 'native-app-lock',
          category: 'applock',
          index: '04',
          title: 'প্লে-কমপ্লায়েন্ট নেটিভ অ্যাপ লক',
          subtitle: 'AccessibilityService ও QUERY_ALL_PACKAGES ছাড়াই অন-ডিভাইস অ্যাপ সুরক্ষা',
          summary:
            'নির্বাচিত অ্যাপগুলোকে পিন বা বায়োমেট্রিক লকের মাধ্যমে সুরক্ষিত রাখুন। Google Play-এর নীতিমালা কঠোরভাবে মেনে চলতে এতে AccessibilityService বা QUERY_ALL_PACKAGES ব্যবহার করা হয়নি।',
          technicalDetails: [
            'সুরক্ষিত কোনো অ্যাপ সামনে (foreground) এলে তা শনাক্ত করতে কেবল Android Usage Access (UsageStatsManager) ব্যবহার করে।',
            'লক স্ক্রিন ওভারলে দেখাতে Display Over Other Apps (SYSTEM_ALERT_WINDOW) এবং নির্ভরযোগ্য সুরক্ষার জন্য দৃশ্যমান Foreground Service নোটিফিকেশন ব্যবহার করে।',
            'সাধারণ ACTION_MAIN / CATEGORY_LAUNCHER ইন্টেন্ট কুয়েরির মাধ্যমে অ্যাপ তালিকা দেখায় এবং লোকাল BiometricPrompt সমর্থন করে।',
            'App Lock-এর সব সেটিংস, পিন ও সুরক্ষিত অ্যাপের তালিকা ১০০% ডিভাইসে থাকে এবং ক্লাউড ব্যাকআপ থেকে বাদ রাখা হয়।',
          ],
          androidApis: ['UsageStatsManager', 'SYSTEM_ALERT_WINDOW', 'Foreground Service', 'ACTION_MAIN / CATEGORY_LAUNCHER', 'BiometricPrompt'],
          accentType: 'emerald',
        },
        {
          id: 'drive-backup',
          category: 'backup',
          index: '05',
          title: 'ঐচ্ছিক Google Drive ক্লাউড ব্যাকআপ ও রিস্টোর',
          subtitle: 'ডিফল্টভাবে অফলাইন; চাইলে সরাসরি নিজের Google Drive-এ ব্যাকআপ',
          summary:
            'Hidden Vault ডিফল্টভাবে ১০০% অফলাইনে চলে। ব্যবহারকারী স্বেচ্ছায় Google Drive Cloud Backup খুললে তবেই ইন্টারনেট (INTERNET, ACCESS_NETWORK_STATE) ব্যবহৃত হয়।',
          technicalDetails: [
            'Google Sign-In / Play Services Authorization-এর মাধ্যমে শুধু সীমিত drive.file, userinfo.email এবং userinfo.profile স্কোপ চায়।',
            'ছবি, ভিডিও, থাম্বনেইল, অ্যালবাম, নোটস, পিডিএফ, ভল্ট সেটিংস ও এনক্রিপ্টেড লক ক্রেডেনশিয়াল ব্যাকআপ হয় (App Lock ডেটা কখনোই ব্যাকআপ হয় না)।',
            'সরাসরি আপনার নিজের Google Drive-এর "Hidden Vault Backups" ফোল্ডারে HiddenVault_<timestamp>_manifest.json ও HiddenVault_<timestamp>.zip হিসেবে সেভ হয়।',
            'Google Drive থেকে এক-ট্যাপে রিস্টোর, এবং OpenDocument পিকার দিয়ে "Restore from File (.zip / Drive)" সুবিধা (আধুনিক .zip ও পুরনো পাসফ্রেজ-এনক্রিপ্টেড .hvbackup ফাইল সমর্থিত)।',
          ],
          androidApis: ['drive.file Scope', 'userinfo.email & profile', 'OpenDocument (.zip / .hvbackup)', 'HTTPS Direct to Drive'],
          accentType: 'sky',
        },
      ],
    },
    architecturePage: {
      kicker: 'প্রাইভেসি ও ডেটা আর্কিটেকচার',
      title: 'ডেটা কোথায় থাকে, সঠিক অ্যান্ড্রয়েড পারমিশন এবং Google Drive স্বচ্ছতা',
      subtitlePre: 'Hidden Vault (',
      subtitlePost:
        ') ন্যূনতম OS সুবিধা ব্যবহার করে তৃতীয় পক্ষের ডেটা ঝুঁকি দূর করতে তৈরি। প্রতিটি স্টোরেজ স্তর ও ঐচ্ছিক নেটওয়ার্ক ব্যবহার নিচে বিস্তারিত দেওয়া হলো।',
      storageTitle: 'লোকাল স্টোরেজ ও ক্রিপ্টোগ্রাফিক সীমানা',
      cards: [
        {
          tag: '০১ · অ্যাপ প্রাইভেট স্যান্ডবক্স',
          title: 'ইন্টারনাল ফাইলস + Room SQLite',
          desc: 'ফটো, ভিডিও, থাম্বনেইল, অ্যালবাম, নোটস ও পিডিএফ অ্যান্ড্রয়েডের নিজস্ব প্রাইভেট ডিরেক্টরি ও লোকাল Room ডেটাবেসে থাকে—যা পাবলিক গ্যালারি বা অন্য কোনো অ্যাপ দেখতে পায় না।',
        },
        {
          tag: '০২ · ক্রেডেনশিয়াল সুরক্ষা',
          title: 'Keystore AES-256-GCM',
          desc: 'ভল্ট লক, ক্যালকুলেটর পিন, নোটস লক ও পিডিএফ লকের তথ্য Android Keystore (AES-256-GCM) দ্বারা এনক্রিপ্টেড salted SHA-256 হ্যাশ হিসেবে ডিভাইসেই থাকে এবং ৩০–৬০০ সেকেন্ডের লকআউট সুরক্ষা দেয়।',
        },
        {
          tag: '০৩ · OS ব্যাকআপ প্রতিরোধ',
          title: 'allowBackup="false"',
          desc: 'অ্যাপ ম্যানিফেস্টে Android OS Auto Backup স্পষ্টভাবে বন্ধ রাখা হয়েছে, যাতে অজান্তেই OS ক্লাউড ব্যাকআপে আপনার ব্যক্তিগত ফাইল বা কী চলে না যায়।',
        },
      ],
      permTitle: 'সঠিক অ্যান্ড্রয়েড পারমিশন ম্যাট্রিক্স',
      permSubtitle: 'ব্যবহৃত প্রতিটি API এবং সচেতনভাবে বর্জিত পারমিশনগুলোর তালিকা যাচাই করুন।',
      permFilters: [
        { id: 'all', label: 'সব' },
        { id: 'Used', label: 'ব্যবহৃত' },
        { id: 'Optional', label: 'ঐচ্ছিক' },
        { id: 'Explicitly Excluded', label: 'সম্পূর্ণ বর্জিত' },
      ],
      colApi: 'Android API / পারমিশন',
      colPurpose: 'উদ্দেশ্য ও কমপ্লায়েন্স কারণ',
      colTrigger: 'কখন ব্যবহৃত হয়',
      colStatus: 'অবস্থা',
      statusUsed: 'ব্যবহৃত',
      statusOptional: 'ঐচ্ছিক',
      statusExcluded: 'বর্জিত',
      permissions: [
        {
          permission: 'PickVisualMedia (Photo Picker) & OpenDocument (SAF)',
          purpose: 'ব্যবহারকারীর পছন্দের ফটো, ভিডিও, পিডিএফ এবং ব্যাকআপ আর্কাইভ (.zip / .hvbackup) নির্বাচন করা।',
          scopeOrTrigger: 'শুধুমাত্র Import বা Restore from File চাপলে',
          status: 'Used',
        },
        {
          permission: 'USE_BIOMETRIC (BiometricPrompt)',
          purpose: 'ভল্ট, নোটস, পিডিএফ ও অ্যাপ লকের জন্য ঐচ্ছিক ফিঙ্গারপ্রিন্ট/ফেস আনলক।',
          scopeOrTrigger: 'শুধু ডিভাইসের লোকাল বায়োমেট্রিক প্রম্পট; ডেটা কখনোই OS-এর বাইরে যায় না',
          status: 'Optional',
        },
        {
          permission: 'PACKAGE_USAGE_STATS (UsageStatsManager)',
          purpose: 'ব্যবহারকারীর লক করা কোনো অ্যাপ ফোরগ্রাউন্ডে খুললে তা শনাক্ত করা।',
          scopeOrTrigger: 'কেবল App Lock চালু করে Usage Access দিলে',
          status: 'Optional',
        },
        {
          permission: 'SYSTEM_ALERT_WINDOW (Display Over Other Apps)',
          purpose: 'সুরক্ষিত অ্যাপের ওপরে App Lock পিন বা বায়োমেট্রিক ওভারলে দেখানো।',
          scopeOrTrigger: 'শুধুমাত্র App Lock সক্রিয় থাকলে',
          status: 'Optional',
        },
        {
          permission: 'FOREGROUND_SERVICE',
          purpose: 'নির্ভরযোগ্য App Lock পর্যবেক্ষণের জন্য একটি দৃশ্যমান সিস্টেম নোটিফিকেশন দেখানো।',
          scopeOrTrigger: 'শুধুমাত্র App Lock মনিটরিং চালু থাকলে',
          status: 'Optional',
        },
        {
          permission: 'INTERNET & ACCESS_NETWORK_STATE',
          purpose: 'ঐচ্ছিক ক্লাউড ব্যাকআপ ও রিস্টোরের জন্য সরাসরি Google Play Services / Drive API-এর সাথে যোগাযোগ।',
          scopeOrTrigger: 'শুধু ব্যবহারকারী Google Drive Cloud Backup চালালে',
          status: 'Optional',
        },
        {
          permission: 'READ_EXTERNAL_STORAGE / READ_MEDIA_IMAGES / READ_MEDIA_VIDEO',
          purpose: 'পুরো ডিভাইস মিডিয়া স্ক্যান করার পারমিশন কখনোই চাওয়া হয় না।',
          scopeOrTrigger: 'জিরো-পারমিশন সিস্টেম Photo Picker দিয়ে প্রতিস্থাপিত',
          status: 'Explicitly Excluded',
        },
        {
          permission: 'AccessibilityService (BIND_ACCESSIBILITY_SERVICE)',
          purpose: 'App Lock বা স্ক্রিন রিডিংয়ের জন্য কখনোই ব্যবহৃত হয় না।',
          scopeOrTrigger: 'প্লে-কমপ্লায়েন্ট UsageStatsManager + SYSTEM_ALERT_WINDOW ব্যবহৃত',
          status: 'Explicitly Excluded',
        },
        {
          permission: 'QUERY_ALL_PACKAGES',
          purpose: 'সব প্যাকেজ স্ক্যান করার ব্রড পারমিশন কখনোই ঘোষণা করা হয়নি।',
          scopeOrTrigger: 'সাধারণ ACTION_MAIN / CATEGORY_LAUNCHER ইন্টেন্ট কুয়েরি ব্যবহৃত',
          status: 'Explicitly Excluded',
        },
        {
          permission: 'com.google.android.gms.permission.AD_ID',
          purpose: 'কোনো Advertising ID, অ্যাড SDK বা আচরণগত ট্র্যাকিং নেই।',
          scopeOrTrigger: '১০০% বিজ্ঞাপন ও ট্র্যাকারমুক্ত আর্কিটেকচার',
          status: 'Explicitly Excluded',
        },
      ],
      oauthKicker: 'Google Drive OAuth স্বচ্ছতা',
      oauthTitle: 'অনুরোধকৃত Google OAuth স্কোপ ও ব্যাকআপ ফরম্যাট',
      oauthPolicyLink: 'সম্পূর্ণ OAuth Limited Use নীতি',
      scopes: [
        {
          scope: 'https://www.googleapis.com/auth/drive.file',
          label: 'শুধু অ্যাপ-নির্মিত ফাইলের অ্যাক্সেস',
          explanation:
            'Hidden Vault-কে কেবল নিজের তৈরি "Hidden Vault Backups" ফোল্ডার ও ফাইলের অ্যাক্সেস দেয়। আপনার Google Drive-এর অন্য কোনো ফাইল অ্যাপটি দেখতে বা পরিবর্তন করতে পারে না।',
        },
        {
          scope: 'https://www.googleapis.com/auth/userinfo.email',
          label: 'সংযুক্ত অ্যাকাউন্টের ইমেইল প্রদর্শন',
          explanation:
            'কেবল অ্যাপের Cloud Backup Settings স্ক্রিনে সংযুক্ত Google অ্যাকাউন্টের ইমেইল দেখানোর জন্য ব্যবহৃত হয়।',
        },
        {
          scope: 'https://www.googleapis.com/auth/userinfo.profile',
          label: 'সংযুক্ত অ্যাকাউন্টের নাম প্রদর্শন',
          explanation:
            'কেবল Cloud Backup Settings UI-তে আপনার প্রোফাইল নাম দেখানোর জন্য ব্যবহৃত হয়। ইমেইল বা নাম কোনো ডেভেলপার সার্ভারে পাঠানো হয় না।',
        },
      ],
      backupTitle: 'কী কী ব্যাকআপ হয় ও ফোল্ডার কাঠামো',
      backupDesc:
        'ব্যাকআপ শুরু করলে ছবি, ভিডিও, থাম্বনেইল, অ্যালবাম, নোটস, পিডিএফ, ভল্ট প্রেফারেন্স ও এনক্রিপ্টেড লক ক্রেডেনশিয়াল (App Lock ডেটা ব্যতীত) সরাসরি আপনার Google Drive-এর "Hidden Vault Backups" ফোল্ডারে HiddenVault_<timestamp>_manifest.json ও HiddenVault_<timestamp>.zip হিসেবে সেভ হয়।',
      restoreTitle: 'রিস্টোর ও ফাইল রিকভারি সামঞ্জস্যতা',
      restoreDesc:
        'Google Drive থেকে এক-ট্যাপে রিস্টোর করুন, অথবা Android OpenDocument পিকার দিয়ে "Restore from File (.zip / Drive)" বেছে নিন—যা আধুনিক .zip ও পুরনো AES-256-GCM পাসফ্রেজ-এনক্রিপ্টেড .hvbackup উভয় ফাইল সমর্থন করে।',
    },
    privacyPage: {
      legalTag: 'আইনি নীতি ও কমপ্লায়েন্স',
      effectiveLabel: 'কার্যকর তারিখ',
      updatedLabel: 'সর্বশেষ হালনাগাদ',
      copyUrl: 'পলিসি লিংক কপি',
      copiedUrl: 'লিংক কপি হয়েছে',
      printPdf: 'প্রিন্ট / PDF',
      title: 'Hidden Vault-এর গোপনীয়তা নীতি (Privacy Policy)',
      introPre: 'এই গোপনীয়তা নীতিটি অ্যান্ড্রয়েড অ্যাপ্লিকেশন ',
      introMid: 'Hidden Vault',
      introMid2: ' (Package ID: ',
      introPost:
        ')-এর জন্য প্রযোজ্য, যা ডেভেলপার দ্বারা পরিচালিত ও smbshojib74@gmail.com ইমেইলে যোগাযোগযোগ্য। এই নীতিমালা Google Play Console Data Safety এবং Google Cloud OAuth App Verification-এর সম্পূর্ণ শর্ত পূরণ করে।',
      s1Title: '১. মূল গোপনীয়তা প্রতিশ্রুতি ও শূন্য ডেভেলপার ডেটা সংগ্রহ',
      s1P1: 'Hidden Vault হলো Android 10 (API 29) থেকে Android 16 (API 36) সমর্থিত একটি অফলাইন-প্রথম প্রাইভেসি ইউটিলিটি। এটি ১০০% বিজ্ঞাপনমুক্ত এবং এতে কোনো অ্যাড SDK, Advertising ID (AD_ID), অ্যানালিটিক্স ট্র্যাকার বা ডেভেলপার-পরিচালিত ব্যাকএন্ড সার্ভার নেই।',
      s1P2: 'ডেভেলপার আপনার কোনো ছবি, ভিডিও, নোটস, পিডিএফ, পাসওয়ার্ড, পিন, App Lock তালিকা বা Google অ্যাকাউন্টের তথ্য কোনো সার্ভারে সংগ্রহ, সংরক্ষণ, বিক্রি বা অ্যাক্সেস করে না।',
      s2Title: '২. Google Play Data Safety সারসংক্ষেপ',
      s2Col1: 'ডেটার ধরন',
      s2Col2: 'ডেভেলপার সংগ্রহ করে?',
      s2Col3: 'তৃতীয় পক্ষকে দেয়?',
      s2Col4: 'সংরক্ষণ ও উদ্দেশ্য',
      s2Rows: [
        {
          cat: 'ফটো, ভিডিও, নোটস ও পিডিএফ',
          col: 'না',
          share: 'না',
          desc: 'সম্পূর্ণ অফলাইনে অ্যাপ-প্রাইভেট ইন্টারনাল স্টোরেজ ও Room SQLite ডেটাবেসে থাকে। ঐচ্ছিক ব্যাকআপ কেবল ব্যবহারকারীর নিজের Google Drive-এ যায়।',
        },
        {
          cat: 'লক পিন ও জন্মতারিখ রিকভারি',
          col: 'না',
          share: 'না',
          desc: 'Android Keystore (AES-256-GCM) দ্বারা এনক্রিপ্টেড salted SHA-256 হ্যাশ হিসেবে ডিভাইসেই থাকে। ভল্ট ক্রেডেনশিয়াল ঐচ্ছিক Drive ব্যাকআপে থাকতে পারে; App Lock ডেটা কখনোই ব্যাকআপ হয় না।',
        },
        {
          cat: 'Google অ্যাকাউন্ট ইমেইল ও নাম',
          col: 'না (শুধু ডিভাইস UI)',
          share: 'না',
          desc: 'Google Drive ব্যাকআপে সাইন ইন করলে userinfo.email ও userinfo.profile শুধু Settings-এ অ্যাকাউন্টের পরিচয় দেখানোর জন্য ব্যবহৃত হয়।',
        },
        {
          cat: 'লঞ্চযোগ্য অ্যাপ তালিকা ও ফোরগ্রাউন্ড ব্যবহার',
          col: 'না',
          share: 'না',
          desc: 'Native App Lock-এর জন্য ACTION_MAIN / CATEGORY_LAUNCHER ও UsageStatsManager শুধু ডিভাইসেই প্রসেস হয় এবং সব ব্যাকআপ থেকে বাদ থাকে।',
        },
        {
          cat: 'ডিভাইস আইডি / AD_ID / ক্র্যাশ অ্যানালিটিক্স',
          col: 'না',
          share: 'না',
          desc: 'অ্যাপ্লিকেশনে কোনো Advertising ID, অ্যাড নেটওয়ার্ক বা তৃতীয় পক্ষের অ্যানালিটিক্স SDK নেই।',
        },
      ],
      s3Title: '৩. লোকাল স্টোরেজ, নিরাপত্তা ও OS অটো-ব্যাকআপ',
      s3Items: [
        {
          bold: 'প্রাইভেট ইন্টারনাল স্যান্ডবক্স:',
          text: 'ইমপোর্ট করা ছবি, ভিডিও, থাম্বনেইল, কাস্টম অ্যালবাম, নোটস, চেকলিস্ট ও পিডিএফ ডকুমেন্ট অ্যাপের প্রাইভেট ইন্টারনাল ফাইল ডিরেক্টরি ও Room SQLite ডেটাবেসে অফলাইনে থাকে, যা পাবলিক গ্যালারিতে দেখা যায় না।',
        },
        {
          bold: 'অন-ডিভাইস ক্রিপ্টোগ্রাফিক হ্যাশিং:',
          text: 'Vault Lock, Calculator Disguise PIN, ঐচ্ছিক Notes Lock ও ঐচ্ছিক PDF Lock-এর ক্রেডেনশিয়াল Android Keystore (AES-256-GCM) দিয়ে এনক্রিপ্টেড salted SHA-256 হ্যাশ হিসেবে ডিভাইসে থাকে।',
        },
        {
          bold: 'বায়োমেট্রিক অথেনটিকেশন:',
          text: 'চালু করলে ফিঙ্গারপ্রিন্ট বা ফেস আনলক Android-এর লোকাল BiometricPrompt API ব্যবহার করে। বায়োমেট্রিক তথ্য কখনোই Android OS-এর বাইরে যায় না।',
        },
        {
          bold: 'Android OS Auto Backup নিষ্ক্রিয়:',
          text: 'ম্যানিফেস্টে android:allowBackup="false" থাকায় ভল্টের ফাইল বা এনক্রিপশন কী স্বয়ংক্রিয় OS ক্লাউড ব্যাকআপে কপি হয় না।',
        },
        {
          bold: 'নিয়ন্ত্রিত এক্সপোর্ট ও শেয়ারিং:',
          text: 'ডিভাইসে কপি এক্সপোর্ট করতে MediaStore এবং শুধু আপনি Share চাপলে অস্থায়ী FileProvider URI ব্যবহৃত হয়।',
        },
      ],
      s4Title: '৪. অ্যান্ড্রয়েড পারমিশন ও সিস্টেম API',
      s4Items: [
        {
          bold: 'জিরো-পারমিশন মিডিয়া ও ডকুমেন্ট ইমপোর্ট:',
          text: 'ছবি-ভিডিও PickVisualMedia বা ShareReceiverActivity দিয়ে এবং পিডিএফ ও ব্যাকআপ ফাইল (.zip / .hvbackup) OpenDocument (SAF) দিয়ে ইমপোর্ট হয়। READ_EXTERNAL_STORAGE, READ_MEDIA_IMAGES বা READ_MEDIA_VIDEO চাওয়া হয় না।',
        },
        {
          bold: 'প্লে-কমপ্লায়েন্ট নেটিভ অ্যাপ লক:',
          text: 'App Lock চালু করলে UsageStatsManager, SYSTEM_ALERT_WINDOW, দৃশ্যমান Foreground Service নোটিফিকেশন এবং ACTION_MAIN / CATEGORY_LAUNCHER ব্যবহৃত হয়। AccessibilityService বা QUERY_ALL_PACKAGES ব্যবহৃত হয় না।',
        },
        {
          bold: 'নেটওয়ার্ক অ্যাক্সেস:',
          text: 'স্বাভাবিক অফলাইন ব্যবহারে INTERNET ও ACCESS_NETWORK_STATE নিষ্ক্রিয় থাকে; কেবল Google Drive Cloud Backup বা Restore চালালে ব্যবহৃত হয়।',
        },
      ],
      s5Title: '৫. Google Drive ক্লাউড ব্যাকআপ ও Google API User Data Policy (Limited Use)',
      s5Intro:
        'Google Drive ব্যাকআপ সম্পূর্ণ ঐচ্ছিক। Google Sign-In দিয়ে সংযুক্ত হলে Hidden Vault কেবল নিচের সীমিত OAuth 2.0 স্কোপগুলো চায়:',
      s5Scopes: [
        {
          scope: 'https://www.googleapis.com/auth/drive.file',
          note: '(কেবল Hidden Vault-এর তৈরি "Hidden Vault Backups" ফোল্ডার ও ব্যাকআপ ফাইলের অ্যাক্সেস দেয়—আপনার Drive-এর অন্য কোনো ফাইলে নয়।)',
        },
        {
          scope: 'https://www.googleapis.com/auth/userinfo.email',
          note: '(শুধুমাত্র Cloud Backup Settings-এ সংযুক্ত Google অ্যাকাউন্টের ইমেইল দেখানোর জন্য।)',
        },
        {
          scope: 'https://www.googleapis.com/auth/userinfo.profile',
          note: '(শুধুমাত্র Cloud Backup Settings-এ সংযুক্ত অ্যাকাউন্টের নাম দেখানোর জন্য।)',
        },
      ],
      s5Transfer:
        'সরাসরি ডিভাইস থেকে Drive-এ স্থানান্তর: ব্যাকআপ করা ফাইল (ছবি, ভিডিও, থাম্বনেইল, অ্যালবাম, নোটস, পিডিএফ, ভল্ট প্রেফারেন্স ও এনক্রিপ্টেড লক ক্রেডেনশিয়াল—App Lock ডেটা বাদে) সরাসরি HTTPS-এর মাধ্যমে আপনার নিজের Google Drive-এর "Hidden Vault Backups" ফোল্ডারে HiddenVault_<timestamp>_manifest.json ও HiddenVault_<timestamp>.zip হিসেবে সেভ হয়।',
      s5LimitedTitle: 'Google API Services User Data Policy — Limited Use ঘোষণা:',
      s5LimitedPre: 'Google API থেকে প্রাপ্ত তথ্যের ব্যবহার ও স্থানান্তরের ক্ষেত্রে Hidden Vault সম্পূর্ণরূপে ',
      s5LimitedLink: 'Google API Services User Data Policy',
      s5LimitedPost: ' এবং এর Limited Use শর্তাবলী মেনে চলে:',
      s5LimitedBullets: [
        'Google Drive (drive.file) ও প্রোফাইল ডেটা (userinfo.email, userinfo.profile) কেবল Hidden Vault-এর ভেতরে ব্যাকআপ, রিস্টোর ও অ্যাকাউন্ট লেবেল দেখানোর জন্য ব্যবহৃত হয়।',
        'আমরা কখনোই Google ইউজার ডেটা তৃতীয় পক্ষ, বিজ্ঞাপনদাতা বা ডেটা ব্রোকারের কাছে বিক্রি বা হস্তান্তর করি না, এবং বিজ্ঞাপন বা AI/ML মডেল প্রশিক্ষণে ব্যবহার করি না।',
        'কোনো ডেভেলপার সার্ভার না থাকায় কোনো ব্যক্তি বা বাহ্যিক সিস্টেম আপনার Google Drive ব্যাকআপ দেখতে বা পড়তে পারে না।',
      ],
      s6Title: '৬. ডেটা সংরক্ষণ, নিয়ন্ত্রণ ও মুছে ফেলা',
      s6Intro:
        'সব ডেটা আপনার নিজের ডিভাইসে ও ঐচ্ছিকভাবে আপনার Google Drive-এ থাকায় আপনি যেকোনো সময় তা মুছে ফেলতে বা অ্যাক্সেস বাতিল করতে পারেন:',
      s6Items: [
        {
          bold: 'অ্যাপ থেকে মুছে ফেলা:',
          text: 'Hidden Vault-এর ভেতর থেকেই যেকোনো ছবি, ভিডিও, অ্যালবাম, নোট, পিডিএফ বা Drive ব্যাকআপ ডিলিট করা যায়।',
        },
        {
          bold: 'সম্পূর্ণ লোকাল ইরেজার:',
          text: 'Hidden Vault আনইনস্টল করলে ডিভাইসের প্রাইভেট ইন্টারনাল স্যান্ডবক্স ও Room ডেটাবেস স্থায়ীভাবে মুছে যায়।',
        },
        {
          bold: 'Google Drive ও OAuth অ্যাক্সেস বাতিল:',
          text: 'অ্যাপের Settings থেকে Sign Out করুন, Google Drive থেকে "Hidden Vault Backups" ফোল্ডার ডিলিট করুন, অথবা myaccount.google.com/permissions থেকে অ্যাক্সেস রিভোক করুন।',
        },
      ],
      s7Title: '৭. শিশুদের গোপনীয়তা ও নীতিমালার পরিবর্তন',
      s7Body:
        'Hidden Vault কোনো ডেভেলপার সার্ভারে শিশু বা কোনো ব্যবহারকারীর ব্যক্তিগত তথ্য সংগ্রহ করে না। ভবিষ্যতে Android প্ল্যাটফর্ম বা অ্যাপ ফিচারের কারণে এই নীতি হালনাগাদ হলে নতুন তারিখসহ এই পেজে প্রকাশ করা হবে।',
      s8Title: '৮. যোগাযোগ ও গোপনীয়তা সংক্রান্ত প্রশ্ন',
      s8Body:
        'এই গোপনীয়তা নীতি, Google Drive OAuth পারমিশন বা Google Play Data Safety সম্পর্কে কোনো প্রশ্ন থাকলে সরাসরি ডেভেলপারের সাথে যোগাযোগ করুন:',
      s8App: 'অ্যাপ্লিকেশন',
      s8Pkg: 'প্যাকেজ আইডি',
      s8Email: 'ডেভেলপার ইমেইল',
    },
    termsPage: {
      kicker: 'শর্তাবলী ও সহায়তা',
      title: 'ব্যবহারের শর্তাবলী ও সাধারণ প্রশ্নোত্তর (FAQ)',
      subtitle:
        'লোকাল ভল্ট ব্যবহার, পিন ও ব্যাকআপের দায়িত্ব এবং প্রয়োজনীয় সমস্যার সমাধান সংক্রান্ত নির্দেশিকা।',
      termsTitle: 'ব্যবহারের শর্তাবলী',
      effectivePrefix: 'কার্যকর',
      terms: [
        {
          title: '০১. অফলাইন ইউটিলিটি ও লোকাল মালিকানা',
          body: 'Hidden Vault একটি লোকাল অ্যান্ড্রয়েড প্রাইভেসি টুল। কোনো ডেভেলপার সার্ভারে আপনার ফাইল বা মাস্টার পিন থাকে না বলে পিন, DOB রিকভারি এবং ঐচ্ছিক ব্যাকআপ সংরক্ষণের দায়িত্ব সম্পূর্ণ আপনার।',
        },
        {
          title: '০২. আনইনস্টল ও OS Auto Backup নিষ্ক্রিয়তা',
          body: 'নিরাপত্তার স্বার্থে android:allowBackup="false" চালু রয়েছে। তাই আগে থেকে এক্সপোর্ট বা Google Drive / .zip ব্যাকআপ না নিয়ে অ্যাপ আনইনস্টল বা অ্যাপ ডেটা ক্লিয়ার করলে লোকাল ফাইল স্থায়ীভাবে মুছে যাবে।',
        },
        {
          title: '০৩. ঐচ্ছিক Google Drive ইন্টিগ্রেশন',
          body: 'Google Drive সংযুক্ত করলে ব্যাকআপ আপনার নিজস্ব Google অ্যাকাউন্টে Google-এর শর্তানুযায়ী জমা হয়। App Lock সেটিংস, পিন ও সুরক্ষিত অ্যাপ তালিকা কখনোই ক্লাউডে ব্যাকআপ হয় না।',
        },
        {
          title: '০৪. বৈধ ব্যক্তিগত ব্যবহার ও সাপোর্ট',
          body: 'আইনসম্মত ব্যক্তিগত গোপনীয়তা ও ফাইল সুরক্ষার কাজে অ্যাপটি ব্যবহার করবেন। যেকোনো সহায়তার জন্য smbshojib74@gmail.com-এ যোগাযোগ করতে পারেন।',
        },
      ],
      faqTitle: 'সাহায্য ও সাধারণ প্রশ্নোত্তর',
      faqSubtitle: 'ক্যাটাগরি অনুযায়ী ফিল্টার করুন বা নির্দিষ্ট বিষয় লিখে খুঁজুন।',
      searchPlaceholder: 'প্রশ্ন খুঁজুন (যেমন: .hvbackup, PIN)',
      faqFilters: ['All', 'Security', 'Media & Files', 'App Lock', 'Google Drive'],
      faqFilterLabels: {
        All: 'সব',
        Security: 'নিরাপত্তা',
        'Media & Files': 'মিডিয়া ও ফাইল',
        'App Lock': 'অ্যাপ লক',
        'Google Drive': 'Google Drive',
      },
      emptyMsg: 'কোনো মিল পাওয়া যায়নি। ফিল্টার পরিবর্তন করুন অথবা',
      emptyBtn: 'ডেভেলপার সাপোর্টে যোগাযোগ করুন',
      faqs: [
        {
          id: 'faq-1',
          category: 'Security',
          question: 'অ্যাপে ঢুকলেই কি প্রথমে ক্যালকুলেটর আসে, নাকি Calculator Disguise কীভাবে কাজ করে?',
          answer:
            'না, অ্যাপটি প্রথমবার ওপেন করলেই ক্যালকুলেটর চালু হয় এমন কোনো ফিচার নেই। বরং ব্যবহারকারীর তাৎক্ষণিক নিরাপত্তার জন্য অ্যাপের ভেতরের ডান পাশের কর্নারে একটি ক্যালকুলেটর অপশন দেওয়া আছে: আপনি ভল্ট ব্যবহার করার সময় হঠাৎ কেউ পাশে চলে এলে ওই ক্যালকুলেটর বাটনে চাপ দিয়ে অন্যদের কাছে এটিকে সাধারণ ক্যালকুলেটর হিসেবে দেখাতে পারবেন, যাতে কেউ বুঝতে না পারে ভেতরে গোপন ভল্ট রয়েছে। পরে আপনার নির্দিষ্ট পিন লিখে "=" চাপলেই আবার প্রাইভেট ভল্টে ফিরে আসবেন।',
        },
        {
          id: 'faq-2',
          category: 'Security',
          question: 'কেউ বারবার ভুল পিন দিলে কী হয়?',
          answer:
            'ভুল পিন দিলে ডিভাইসে ৩০ সেকেন্ড থেকে ৬০০ সেকেন্ড পর্যন্ত ক্রমবর্ধমান লকআউট চালু হয়। পিন ভুলে গেলে সেটআপের সময় দেওয়া জন্মতারিখ (DOB) রিকভারি ব্যবহার করতে পারবেন।',
        },
        {
          id: 'faq-3',
          category: 'Security',
          question: 'Hidden Vault কেন Android Auto Backup (allowBackup="false") বন্ধ রাখে?',
          answer:
            'Android OS Auto Backup স্বয়ংক্রিয়ভাবে অ্যাপ ডেটা Google-এর ডিভাইস ব্যাকআপে কপি করে। তাই android:allowBackup="false" দিয়ে এটি বন্ধ রাখা হয় যাতে ভল্ট ফাইল বা Keystore ক্রেডেনশিয়াল অজান্তেই লিক না হয়।',
        },
        {
          id: 'faq-4',
          category: 'Media & Files',
          question: 'Hidden Vault কেন Photos & Videos স্টোরেজ পারমিশন চায় না?',
          answer:
            'এটি অ্যান্ড্রয়েডের জিরো-পারমিশন সিস্টেম Photo Picker (PickVisualMedia), ShareReceiverActivity ও পিডিএফের জন্য OpenDocument ব্যবহার করে। ফলে অ্যাপ শুধু আপনার বেছে দেওয়া ফাইলগুলোতেই অ্যাক্সেস পায়—পুরো গ্যালারিতে নয়।',
        },
        {
          id: 'faq-5',
          category: 'Media & Files',
          question: 'Hidden Vault আনইনস্টল করলে ভেতরের ফাইলগুলোর কী হবে?',
          answer:
            'ফাইলগুলো অ্যাপের প্রাইভেট স্যান্ডবক্সে থাকে এবং OS Auto Backup বন্ধ থাকে বলে অ্যাপ আনইনস্টল করলে লোকাল ফাইল সম্পূর্ণ মুছে যায়। তাই আনইনস্টল বা ফোন পরিবর্তনের আগে MediaStore দিয়ে এক্সপোর্ট করুন অথবা Google Drive / .zip ব্যাকআপ নিন।',
        },
        {
          id: 'faq-6',
          category: 'App Lock',
          question: 'App Lock কেন Accessibility-র বদলে Usage Access ও Display Over Other Apps চায়?',
          answer:
            'Google Play নীতিমালা শতভাগ মেনে চলতে AccessibilityService বা QUERY_ALL_PACKAGES ব্যবহার করা হয়নি। এর বদলে UsageStatsManager, ACTION_MAIN / CATEGORY_LAUNCHER, দৃশ্যমান Foreground Service নোটিফিকেশন এবং SYSTEM_ALERT_WINDOW ব্যবহৃত হয়।',
        },
        {
          id: 'faq-7',
          category: 'App Lock',
          question: 'App Lock সেটিংস ও সুরক্ষিত অ্যাপগুলো কি Google Drive-এ ব্যাকআপ হয়?',
          answer:
            'না। App Lock-এর সব সেটিংস, পিন ও সুরক্ষিত অ্যাপ তালিকা ১০০% ডিভাইসে থাকে এবং ক্লাউড ব্যাকআপ থেকে বাদ রাখা হয়।',
        },
        {
          id: 'faq-8',
          category: 'Google Drive',
          question: 'ডেভেলপার কি আমার Google Drive ফাইল বা ব্যাকআপ দেখতে পারেন?',
          answer:
            'না। Hidden Vault-এর কোনো ডেভেলপার সার্ভার নেই। ব্যাকআপ সরাসরি HTTPS-এ আপনার ব্যক্তিগত "Hidden Vault Backups" ফোল্ডারে HiddenVault_<timestamp>_manifest.json ও HiddenVault_<timestamp>.zip হিসেবে জমা হয়।',
        },
        {
          id: 'faq-9',
          category: 'Google Drive',
          question: 'কোন কোন ব্যাকআপ ফরম্যাট থেকে রিস্টোর করা যায়?',
          answer:
            'Google Drive থেকে এক-ট্যাপে রিস্টোর করা যায়, অথবা OpenDocument পিকারের মাধ্যমে "Restore from File (.zip / Drive)" ব্যবহার করে আধুনিক .zip ও পুরনো AES-256-GCM এনক্রিপ্টেড .hvbackup ফাইল থেকে রিস্টোর করা যায়।',
        },
      ],
    },
    contactPage: {
      kicker: 'যোগাযোগ ও ডেভেলপার সাপোর্ট',
      title: 'কোনো তৃতীয় পক্ষের ট্র্যাকার ছাড়াই সরাসরি ডেভেলপার সাপোর্ট',
      subtitle:
        'Hidden Vault-এর কোনো ব্যাকএন্ড সার্ভার বা টেলিমেট্রি ডেটাবেস না থাকায় সহায়তা সরাসরি ইমেইলের মাধ্যমে দেওয়া হয়।',
      emailCardTitle: 'ডেভেলপার সাপোর্ট ইমেইল',
      copyBtn: 'ইমেইল কপি করুন',
      copiedBtn: 'কপি হয়েছে',
      openMailBtn: 'ইমেইল অ্যাপ খুলুন',
      tipsTitle: 'ইমেইলে যা উল্লেখ করলে সুবিধা হবে',
      tips: [
        'আপনার ফোনের অ্যান্ড্রয়েড ভার্সন (Android 10–16) এবং ডিভাইস মডেল।',
        'কোন মডিউলে সমস্যা হচ্ছে (Vault Media, Calculator Disguise, Notes/PDFs, App Lock, বা Google Drive Restore)।',
        'কখনোই সংবেদনশীল ছবি, পিন বা ব্যাকআপ ফাইল ইমেইলে পাঠাবেন না—ডেভেলপার আপনার লোকাল পিন ডিক্রিপ্ট করতে পারবেন না।',
      ],
      formTitle: 'সাপোর্ট বার্তা লিখুন',
      formSubtitle: 'আপনার বার্তাটি ফরম্যাট করে সরাসরি smbshojib74@gmail.com ঠিকানায় ইমেইল অ্যাপ খুলবে।',
      topicLabel: 'বিষয়',
      topics: [
        'সাধারণ সহায়তা ও বাগ রিপোর্ট',
        'Google Drive ব্যাকআপ ও রিস্টোর (.zip / .hvbackup)',
        'প্লে-কমপ্লায়েন্ট App Lock ও পারমিশন',
        'প্রাইভেসি পলিসি ও Data Safety জিজ্ঞাসা',
      ],
      osLabel: 'অ্যান্ড্রয়েড ভার্সন',
      emailLabel: 'আপনার ইমেইল (ঐচ্ছিক)',
      emailPlaceholder: 'you@example.com',
      detailsLabel: 'বিস্তারিত',
      detailsPlaceholder: 'আপনার প্রশ্ন, ডিভাইসের আচরণ বা মতামত লিখুন...',
      errEmail: 'সঠিক ইমেইল ঠিকানা লিখুন অথবা ঘরটি খালি রাখুন।',
      errMsg: 'অনুগ্রহ করে কমপক্ষে ১০ অক্ষরের বিস্তারিত বার্তা লিখুন।',
      successPre: 'সাপোর্ট ড্রাফট প্রস্তুত হয়েছে। আপনার ইমেইল অ্যাপ স্বয়ংক্রিয়ভাবে না খুললে,',
      successLink: 'এখানে ক্লিক করে mailto চালু করুন',
      submitBtn: 'ইমেইল ক্লায়েন্টে পাঠান',
    },
  },
};
