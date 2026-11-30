# Changelog

This file documents all notable changes to this project.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) with the following exceptions:

- All releases, including minor and patch releases, may modify the presets in a way that raises new concerns that you must address (e.g. new linting issues in Oxlint or new formatting issues in Oxfmt).
- All releases, including minor and patch releases, may require you to upgrade tools to a newer minor or patch version to remain compatible with the presets.

## [Unreleased]

## [1.0.0] - 2026-11-30
### Added
- [MIT license](https://choosealicense.com/licenses/mit).
- New config helpers: `defineOxfmtConfig()` and `defineOxlintConfig()`.
- New Oxfmt preset: `oxfmtPreset()`.
- New Oxlint preset: `oxlintPreset()`.
- New Oxlint preset: `oxlintReactPreset()`.
- New Oxlint preset: `oxlintNextjsPreset()`.
- New Oxlint preset: `oxlintReactRouterPreset()`.
- New Oxlint preset: `oxlintStorybookPreset()`.
- New Oxlint helpers: `oxlintNoUnusedVarsOptions()` and `oxlintRestrictedImportPatterns()`.
- New TypeScript preset: `@rainstormy/presets-web/typescript`.
- New peer dependency: `oxfmt >=0.80.0 <1.0.0`.
- New peer dependency: `oxlint >=1.95.0 <2.0.0`.
- New peer dependency: `typescript >=7.0.2 <8.0.0`.
- New optional peer dependency: `oxlint-tsgolint >=7.0.2009`. Not needed for Vite+ which bundles `tsrs` instead.

[unreleased]: https://github.com/rainstormy/presets-web/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/rainstormy/presets-web/releases/tag/v1.0.0
