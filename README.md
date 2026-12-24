# x12lab Documentation

Public documentation for x12lab applications, hosted at https://x12lab.github.io/.

## Cost of Running

- [English user guide](docs/cost-of-running/index.md)
- [Russian user guide](i18n/ru/docusaurus-plugin-content-docs/current/cost-of-running/index.md)
- [Connect IQ Store](https://apps.garmin.com/apps/a10244aa-1158-4adb-a83d-440b3189acec)

The guides in this repository are the source for the public website. Edit them in Markdown, keeping the existing slugs stable. Place public illustrations in `static/img/cost-of-running/` and reference them as `/img/cost-of-running/filename`. To add a locale, add it to `docusaurus.config.js`, translate the documents under `i18n/<locale>/docusaurus-plugin-content-docs/current/`, and translate the site UI.

## Local development

Use Node.js 24 and npm:

```sh
npm ci
npm start
# Preview Russian:
npm start -- --locale ru
# Build all languages and validate the generated routes:
npm run build
npm run check
npm run serve
```

GitHub Actions builds and checks pull requests and publishes updates pushed to `main` via GitHub Pages. The repository's Pages source must be **GitHub Actions**. The build is self-contained and does not access any private repository, tokens, training data, or application source code. Search is built locally from the public documents.

## Initial migration

The English and Russian guides and the illustrations referenced by them were migrated from the existing approved user documentation. The text is retained, with front matter and illustration paths adjusted for the documentation site.
