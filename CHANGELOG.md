# Changelog

All notable changes to androidever are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [1.1.0] — 2026-12-12

### Added
- **Keystore & signing command builder**: keytool, apksigner and zipalign commands, SHA-1/SHA-256
  fingerprints for Firebase and Google Sign-In, upload certificate export and base64 for CI secrets.
- Open-source release under the MIT licence, with contributing guide, security policy, issue and
  pull request templates.
- GitHub Actions build check, including a script that keeps the tool registry and pages in sync.
- "Report it on GitHub" and "View the source" links on every tool page; GitHub links in the header,
  footer, About and Contact pages.

### Changed
- Tool counts on the home and tools pages are computed from the registry instead of hard-coded.

## [1.0.0] — 2026-12-06

### Added
- Initial launch with eleven tools: dp ⇄ px converter, screen density calculator, aspect ratio
  calculator, ADB command builder, fastboot command builder, API level lookup, JSON → Kotlin,
  strings.xml escaper, colour to Android XML, Play Store listing checker and battery charge time calculator.
