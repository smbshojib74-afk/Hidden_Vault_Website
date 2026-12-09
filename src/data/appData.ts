export type AppRoute =
  | '/'
  | '/features'
  | '/architecture'
  | '/privacy-policy'
  | '/terms'
  | '/contact';

export const APP_IDENTITY = {
  name: 'Hidden Vault',
  packageId: 'com.aistudio.hiddenvault.kxmpzq',
  platform: 'Android 10 (API 29) – Android 16 (API 36)',
  supportEmail: 'smbshojib74@gmail.com',
  monetization: '100% Free of Ads · No Ad SDKs · No AD_ID · No Analytics Trackers · No Developer Servers',
  policyEffectiveDate: 'December 8, 2026',
  policyUpdatedDate: 'December 8, 2026',
  downloadUrl: '',
} as const;

export interface ModuleSpec {
  id: string;
  category: 'media' | 'security' | 'documents' | 'applock' | 'backup';
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  technicalDetails: string[];
  androidApis: string[];
  accentType: 'violet' | 'emerald' | 'sky';
}

export const APP_MODULES: ModuleSpec[] = [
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
    androidApis: [
      'PickVisualMedia',
      'ShareReceiverActivity',
      'Room SQLite',
      'MediaStore (Export)',
      'FileProvider (Explicit Share)',
    ],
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
      'Quick Calculator Disguise button in the top-right corner inside the app: Hidden Vault does not open into a calculator on launch, but tapping the top-right calculator button when someone is nearby instantly switches the screen to a working calculator. Entering your secret PIN followed by "=" returns you to the private vault.',
      'Android OS Auto Backup (android:allowBackup="false") is explicitly disabled so private vault files and encryption keys never leak through automatic OS backups.',
    ],
    androidApis: [
      'Android Keystore (AES-256-GCM)',
      'Salted SHA-256',
      'BiometricPrompt',
      'android:allowBackup="false"',
    ],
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
    androidApis: [
      'OpenDocument (SAF)',
      'Room SQLite',
      'Optional Notes Lock',
      'Optional PDF Lock',
    ],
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
    androidApis: [
      'UsageStatsManager',
      'SYSTEM_ALERT_WINDOW',
      'Foreground Service',
      'ACTION_MAIN / CATEGORY_LAUNCHER',
      'BiometricPrompt',
    ],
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
    androidApis: [
      'drive.file Scope',
      'userinfo.email & profile',
      'OpenDocument (.zip / .hvbackup)',
      'HTTPS Direct to User Drive',
    ],
    accentType: 'sky',
  },
];

export interface HowItWorksStep {
  step: string;
  title: string;
  headline: string;
  description: string;
  mechanism: string;
  storageLocation: string;
  permissionNote: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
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
    headline: 'Switch to a working calculator anytime via the top-right button',
    description:
      'Hidden Vault does not open as a calculator on launch—instead, a quick Calculator button sits in the top-right corner inside the app. If someone approaches, tap it to hide the vault behind a working calculator, then enter your PIN + "=" to return. You can also lock other installed apps on-device using UsageStatsManager and SYSTEM_ALERT_WINDOW.',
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
];

export interface PermissionEntry {
  permission: string;
  purpose: string;
  scopeOrTrigger: string;
  status: 'Used' | 'Optional' | 'Explicitly Excluded';
}

export const PERMISSIONS_MATRIX: PermissionEntry[] = [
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
];

export const GOOGLE_DRIVE_SCOPES = [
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
];

export interface FaqItem {
  id: string;
  category: 'Security' | 'Media & Files' | 'App Lock' | 'Google Drive';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Security',
    question: 'Does Hidden Vault open as a calculator first, or how does Calculator Disguise work?',
    answer:
      'Hidden Vault does not automatically open as a calculator when you first launch the app. Instead, inside the app in the top-right corner there is a quick Calculator Disguise button for instant privacy: if someone walks up near your screen, tap that button to immediately switch to a working calculator so no one sees your vault. Whenever it is safe, entering your secret Calculator Disguise PIN followed by "=" brings you back into the private vault.',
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
];
