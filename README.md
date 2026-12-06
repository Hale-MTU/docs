# Hale Docs

Nextra documentation site for the apps published by Hale MTÜ: OpenVitals, OpenWatch and OpenBridge, and OpenLink, the link between OpenVitals and OpenWatch.

The content lives in `docs/`, one folder each: `docs/openvitals/`, `docs/openwatch/`, `docs/openbridge/` and `docs/openlink/`, under the Hale docs home `docs/index.md`. Each folder's `_meta.ts` is its sidebar; `docs/_meta.ts` is the navbar.

Some pages are ported from the apps' repositories and say so at the bottom ("kept in step with ..."): OpenWatch's watches, Wear OS install, permissions, privacy, release notes and developer pages, and OpenLink's specification. `scripts/app-docs.json` lists them. Edit them in the app's repository, never here: `scripts/sync-app-docs.py` writes them again, rewriting their links for the site, and the `sync-app-docs` workflow runs it once a day (and by hand), builds the site and opens a pull request when a page changed. When none changed it closes a sync pull request left open, since main already has those pages (a release ports them by hand). Locally:

```bash
python3 scripts/sync-app-docs.py                   # clone the repositories and write the pages
python3 scripts/sync-app-docs.py --sources ..      # or use the checkouts next to this one
```

A new ported page goes into `scripts/app-docs.json` and its section's `_meta.ts`. For the workflow to open its pull requests, Settings, Actions, General has to allow GitHub Actions to create pull requests.

Repository:

```text
https://github.com/Hale-MTU/docs
```

Website URL:

```text
https://hale.ngo/docs/
```

## Analytics

Every page loads [Plausible](https://plausible.io/) (`app/plausible.tsx`), with the script of the landing page: the docs are a section of hale.ngo and are counted with it. The redirect pages in `public/` load nothing. What the site collects is in the website privacy notice, [hale.ngo/en/privacy/](https://hale.ngo/en/privacy/), which the footer links and the landing page's repository holds; a change to what this site collects goes there too.

## Local Preview

```bash
npm install
npm run dev
```

## Build

```bash
npm run typecheck
npm run build
```

The build is a static export: every page is written to `out/` as `<path>/index.html`, with the Pagefind search index in `out/_pagefind`. The site has the base path `/docs` (`next.config.ts`), so the dev server answers at `http://localhost:3000/docs/`, and the exported site has to be served from a folder named `docs`:

```bash
mkdir -p /tmp/hale && ln -sfn "$PWD/out" /tmp/hale/docs
python3 -m http.server --directory /tmp/hale 3000   # http://localhost:3000/docs/
```

## Repository Rename

This repository is expected to live at:

```text
https://github.com/Hale-MTU/docs
```

If a local checkout still points to the previous repository slug, update it with:

```bash
git remote set-url origin https://github.com/Hale-MTU/docs
```

## GitHub Pages

The GitHub Actions workflow (`.github/workflows/test.yml`) builds the Nextra site on every push and pull request and, on a push to `main`, deploys `out/` to GitHub Pages.

The site is served at `hale.ngo/docs`, as a section of the landing page's domain, so that the docs and the landing page count as one site to a search engine. No setting in this repository says so: the landing page's repository is the organization's Pages site (`Hale-MTU.github.io`) and holds the domain `hale.ngo`, and GitHub Pages serves every other repository of the organization that has no custom domain of its own under that domain, at `/<repository name>`. This repository is named `docs`, and `basePath` in `next.config.ts` is `/docs` to match; renaming the repository moves the site.

One-time setup: in the repository's Settings → Pages, set the source to "GitHub Actions" and leave the custom domain empty.

`lib/site.ts` holds the site's full address for the canonical link of every page and for `sitemap.xml`. `hale.ngo/robots.txt` belongs to the landing page and lists this site's sitemap.

The old address, `docs.hale.ngo`, is served by the [docs-redirect](https://github.com/Hale-MTU/docs-redirect) repository, which sends every address the site had there to the same page here, including the ones from before OpenVitals moved under `/openvitals/` (`/app/privacy/`, `/features/scales/` and the rest), which released versions of the apps open.

A static host has no server-side redirects, so `public/` holds small redirect pages for this site's own moves: a section without an index page (`/openvitals/app/`, `/openvitals/features/`, `/openvitals/releases/`, `/openvitals/developers/`) sends links to its first page, and a page that moved to another app's section sends links there. Their addresses are written by hand, with the `/docs` base path in them.

## License

The OpenVitals documentation site is licensed under the [`GNU Affero General Public License v3.0 or later`](LICENSE).
