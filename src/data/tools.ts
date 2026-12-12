export type Tool = {
  slug: string;
  name: string;
  short: string;
  description: string;
  category: 'Design' | 'ADB & Fastboot' | 'Development' | 'Publishing';
  icon: string;
  keywords: string[];
};

export const tools: Tool[] = [
  {
    slug: 'dp-px-converter',
    name: 'dp ⇄ px converter',
    short: 'Convert Android dp to pixels (and back) for any screen density.',
    description:
      'Convert dp to px and px to dp using the exact Android density formula. Works for xxhdpi, xxxhdpi and custom DPI values used by phones, tablets and foldables.',
    category: 'Design',
    icon: 'dp',
    keywords: ['dp to px', 'px to dp', 'android density converter', 'dpi calculator'],
  },
  {
    slug: 'screen-density-calculator',
    name: 'Screen density calculator',
    short: 'Work out DPI, density bucket and dp size from a resolution and screen size.',
    description:
      'Enter a display resolution and diagonal in inches to get physical DPI, the Android density bucket, the density scale factor and how many dp wide the screen is.',
    category: 'Design',
    icon: 'dpi',
    keywords: ['android dpi calculator', 'density bucket', 'screen size dp', 'ppi calculator'],
  },
  {
    slug: 'aspect-ratio-calculator',
    name: 'Aspect ratio calculator',
    short: 'Reduce any resolution to its ratio and scale it to a target width.',
    description:
      'Find the simplified aspect ratio of any screen or image resolution, check common Android ratios and scale a design to a new width while keeping proportions.',
    category: 'Design',
    icon: '16:9',
    keywords: ['aspect ratio calculator', 'android screen ratio', '19.5:9', 'image resize ratio'],
  },
  {
    slug: 'adb-command-builder',
    name: 'ADB command builder',
    short: 'Build correct adb commands for install, logcat, screencap and more.',
    description:
      'Pick an ADB action, fill in the blanks and copy a ready-to-run command. Covers APK installs, logcat filtering, screen capture, port forwarding and package management.',
    category: 'ADB & Fastboot',
    icon: 'adb',
    keywords: ['adb commands', 'adb install', 'adb logcat', 'android debug bridge'],
  },
  {
    slug: 'fastboot-command-builder',
    name: 'Fastboot command builder',
    short: 'Generate flash, boot and unlock commands without typos.',
    description:
      'Build fastboot commands for flashing partitions, booting images, unlocking bootloaders and reading device variables. Includes safety notes before you flash.',
    category: 'ADB & Fastboot',
    icon: 'fb',
    keywords: ['fastboot commands', 'fastboot flash boot', 'fastboot unlock', 'android flashing'],
  },
  {
    slug: 'android-api-level-lookup',
    name: 'Android version & API level lookup',
    short: 'Map Android versions, API levels and codenames in one table.',
    description:
      'Search every Android release from Cupcake to the latest, with API level, version number, release year and the Kotlin/Java check you need in code.',
    category: 'Development',
    icon: 'API',
    keywords: ['android api level', 'android version list', 'sdk version chart', 'Build.VERSION_CODES'],
  },
  {
    slug: 'json-to-kotlin',
    name: 'JSON → Kotlin data class',
    short: 'Turn a JSON payload into Kotlin data classes with kotlinx.serialization.',
    description:
      'Paste a JSON response and generate nested Kotlin data classes with correct types, nullable fields and @SerialName annotations for snake_case keys.',
    category: 'Development',
    icon: '{}',
    keywords: ['json to kotlin', 'kotlin data class generator', 'kotlinx serialization', 'json converter'],
  },
  {
    slug: 'strings-xml-escaper',
    name: 'strings.xml escaper',
    short: 'Escape text safely for Android string resources.',
    description:
      'Escape apostrophes, quotes, ampersands and @ symbols for strings.xml, wrap placeholders correctly and preview the exact XML line to paste into your resources.',
    category: 'Development',
    icon: '&lt;?&gt;',
    keywords: ['strings.xml escape', 'android string resources', 'apostrophe strings xml', 'android formatting'],
  },
  {
    slug: 'color-to-android-xml',
    name: 'Color to Android XML',
    short: 'Convert hex colours into colors.xml, Compose and theme snippets.',
    description:
      'Paste any hex colour to get the Android resource entry, Jetpack Compose Color value, RGB/HSL breakdown, contrast ratio and nearest Material palette tone.',
    category: 'Design',
    icon: '#',
    keywords: ['android color converter', 'hex to argb', 'colors.xml', 'compose color'],
  },
  {
    slug: 'play-store-listing-checker',
    name: 'Play Store listing checker',
    short: 'Check title, short and full description lengths before you publish.',
    description:
      'Google Play enforces strict character limits. Paste your listing copy to count characters and see exactly how much room is left for the title, short description and full description.',
    category: 'Publishing',
    icon: 'abc',
    keywords: ['play store character limit', 'app description counter', 'google play listing', 'aso checker'],
  },
  {
    slug: 'battery-charge-calculator',
    name: 'Battery charge time calculator',
    short: 'Estimate charge time from battery capacity, charger power and level.',
    description:
      'Estimate how long a phone takes to charge from its current level to full, accounting for charger wattage, battery capacity, charge efficiency and the CV taper near 100%.',
    category: 'Design',
    icon: 'W',
    keywords: ['battery charge time', 'mah calculator', 'watt charging', 'phone charging speed'],
  },
  {
    slug: 'keystore-signing-commands',
    name: 'Keystore & signing command builder',
    short: 'Generate keytool, apksigner and zipalign commands, and get SHA-1/SHA-256 fingerprints.',
    description:
      'Build the exact keytool, apksigner and zipalign commands for creating a release keystore, printing SHA-1 and SHA-256 fingerprints for Firebase or Google Sign-In, signing and verifying APKs, and exporting an upload certificate.',
    category: 'Publishing',
    icon: 'SHA',
    keywords: ['sha1 fingerprint android', 'keytool command', 'apksigner verify', 'generate keystore', 'debug keystore sha1'],
  },
];

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug)!;

export const categories = ['Design', 'ADB & Fastboot', 'Development', 'Publishing'] as const;
