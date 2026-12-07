# Clinimatix Caravel documentation site

Versioned guides and reference, built with [VitePress](https://vitepress.dev). The site uses Markdown, local full-text search, syntax highlighting and responsive navigation. It is served under `/docs/` and can be deployed on any static host.

## Build and preview

Use Node.js 22 or newer:

```sh
npm ci
npm test
npm run build
npm run preview
```

Open the preview URL with `/docs/` appended. `npm run dev` provides live updates while editing the theme. The build output is `site/.vitepress/dist/`. The product-home link points to `/`; combine the output with the product website for an end-to-end preview.

## Content ownership

Product guides live alongside the [framework source](https://github.com/Clinimatix/Caravel/tree/main/docs). Edit them there and import a reviewed commit here. The site builds entirely from committed snapshots; it needs no framework checkout, network source fetch or .NET build.

- `scripts/catalog.mjs` lists the public documents to import and their navigation groups. Add new framework guides here to include them in the next import.
- `site/v/dev/` is the replaceable development snapshot. Do not hand-edit it.
- `site/v/<version>/` holds an exact release snapshot. Existing release imports are never overwritten.
- `site/versions.json` records each snapshot's version and source commit. Navigation and the version selector read this manifest.
- `site/.vitepress/` owns presentation, navigation and search; `site/index.md` owns the documentation introduction.

## Update development documentation

```sh
# From the framework checkout
node <documentation-checkout>/scripts/sync.mjs . <reviewed-commit> dev

# From the documentation checkout
npm test
npm run build
```

The importer reads only the public document allowlist from Git, not uncommitted files. It rewrites cross-links into the same documentation version and pins source-code links to the imported commit. Review the entire imported diff for accuracy and audience before committing. Keep the introduction and product website's release wording aligned with the new snapshot.

## Add release documentation

After a framework version has actually been published and its tag fetched:

```sh
# From the framework checkout
node <documentation-checkout>/scripts/sync.mjs . v<version> <version>

# From the documentation checkout
npm test
npm run build
```

Replace `<version>` with the exact published version, such as `26.1.0-rc1`. If its snapshot is already present, the importer refuses to replace it. The command requires the tag's commit and the framework's package version to match. It creates a new folder and adds the version to navigation. It does not create tags, publish packages or deploy a website.

Keep one snapshot per published package version, including milestone and RC versions. A patch release gets a new snapshot; the previous version and its navigation remain accessible. The selector preserves the current topic when it exists in the chosen version, otherwise it opens that version's overview. Search within a snapshot is restricted to that version; the documentation homepage searches all versions. Development docs remain clearly labeled as unreleased.

Correct typos or package-availability instructions in a published snapshot through a reviewed docs-only change. For availability corrections, retain the original manifest commit and record the reviewed correction commit in the page’s `availabilityCorrection` or `statusCorrection` frontmatter; do not import newer API behavior into older docs. Make API corrections in the framework and document the version where behavior changed. Test two-version navigation whenever changing the selector or adding the first release.

## Publishing

Build the docs first, then give `site/.vitepress/dist/` to the product website's assembly command. Review the output, links, search and mobile navigation before deploying. Serve actual `.html` files and directory indexes; no SPA catch-all is required. This repository has no automatic deployment workflow.

The supplied Clinimatix logo is used unchanged. Manrope and JetBrains Mono license notices ship with the fonts. Concept studies are excluded from the build.

## Contributing

For guide/API changes, open a pull request in [Clinimatix/Caravel](https://github.com/Clinimatix/Caravel). For navigation, search, theme, documentation introductions or reviewed snapshot corrections, contribute here. Run the tests and build before opening a pull request. Do not include generated output or concept studies.

## License

The documentation and site code use the [MIT license](LICENSE). Clinimatix names and logos are trademarks and are not licensed for unrelated branding. Fonts retain their included licenses.

## Documentation freshness

Every build runs `npm run check:content`. It checks current guides against the release manifest for obsolete pre-RC statements, unavailable-package claims after verified NuGet publication, and mismatched package-install versions. Set `nugetPublished` on a release entry only after checking the published packages. These focused checks catch known drift patterns; they cannot establish that arbitrary prose or examples match implementation.

At release time, review status and installation pages against the actual tag, GitHub release and NuGet feed. Periodically compare changed APIs, CLI schema, samples, package inventory and provider tests with the guides, then check remaining topics on a rotating basis. Compile/run relevant synthetic examples when behavior changes. Keep source corrections in the framework repository and import a reviewed commit; label historical snapshot corrections without changing their API contracts.

## Build dependency security

Stable VitePress 1.6.4 is retained with an explicit Vite 6.4.5 override to avoid the vulnerable Vite 5 and esbuild graph. The Vue plugin accepts Vite 6, and the existing Node.js 22-or-newer requirement is unchanged. Keep the reviewed lock file and run the existing tests, production build and browser checks when changing this override. Remove it only when the upstream dependency graph provides the supported patched tooling directly. Development remains bound to loopback.

Development source metadata can retain an earlier package version while its installation examples recommend the current published maintenance release. In that case, set the development entry's `installationVersion` in `site/versions.json` to the exact verified NuGet release snapshot. The importer preserves this explicit setting. Content checks require that snapshot to be marked released and NuGet-published; release snapshots cannot override their own installation version. The displayed source version and source commit remain unchanged.
