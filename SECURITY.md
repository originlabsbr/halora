# Security policy

## Supported versions

Only the latest minor release receives fixes.

## Reporting a vulnerability

Please do not open a public issue. Report it privately through GitHub: Security tab, then "Report a vulnerability" on https://github.com/originlabsbr/halora. Include the version, a description, and steps to reproduce. You can expect an acknowledgement within five working days.

## Scope

Halora ships CSS and small browser scripts with no runtime dependencies. Relevant reports include script injection through the helpers (for example `themeInitScript`), unsafe defaults in the documented Content Security Policy, and supply chain problems in the release artifacts.
