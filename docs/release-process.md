# Release process

Releases are cut by a maintainer. Contributors never tag or push to `main`.

1. Make sure `develop` is green: tests, build, size, site check, axe.
2. Move the `Unreleased` entries in `CHANGELOG.md` under a new version heading with the date, and bump `version` in `package.json`.
3. Open a release PR from `develop` into `main` and merge it.
4. On `main`, tag the release: `git tag vX.Y.Z && git push origin vX.Y.Z`.

What happens next, automatically:

| Event | Workflow | Result |
|---|---|---|
| Push to `main` | `publish-site.yml` | Builds the site image and pushes `ghcr.io/originlabsbr/halora-site:<sha>` and `:latest`. |
| Tag `v*` | `release.yml` | Builds the package, runs `npm pack`, creates a GitHub Release with the notes from `CHANGELOG.md`, and attaches `originlabsbr-halora-X.Y.Z.tgz`. |
| Tag `v*` and an `NPM_TOKEN` secret | `release.yml` (publish job) | Publishes to npm. Without the secret the job is skipped. |

The site serves each release at `/cdn/halora@X.Y.Z/` with a one year immutable cache, and `/cdn/halora@latest/` with a short cache. Deploy the new image after the tag so the versioned path exists before sites point at it.

To publish unscoped as `halora` later, change `name` in `package.json`. Nothing else refers to the scoped name except the docs.
