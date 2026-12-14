# الرولمانات — installable app package

A deploy-ready static copy of the bearing lookup app, packaged so Chrome installs it with its
own bearing icon and opens it standalone, and so it keeps working with no connection.

The app has two views, switched by the tabs under the title: the bearing lookup, and a gear
calculator (module, teeth, optional helix angle in; pitch / outside / root diameters, circular
pitch and the allowed backlash out).

Everything here is static: no build step, no dependencies, no server code.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page shell: manifest link, icons, theme colour, the standalone runtime shim, service-worker registration. |
| `main.js` | The compiled app (React + the design kit + the bearing and gear data), byte-identical to the published File build. |
| `main.css` | The compiled stylesheet, byte-identical to the published File build except that the 13 font URLs point at `assets/` instead of the hosted asset origin. |
| `manifest.webmanifest` | App manifest: Arabic name, `standalone`, theme `#0f172a`, relative `start_url`/`scope`. |
| `sw.js` | Service worker: caches the whole shell on install, answers navigations with the cached shell, so a reload with no network still runs. |
| `assets/` | The design kit's fonts (woff2/otf/ttf), served locally so offline text is the same as online. |
| `icons/` | Bearing icon: 192 and 512 (`any`), 192 and 512 `maskable`, 180 apple-touch-icon, 32 favicon. |

## Deploy (GitHub Pages)

1. Create a public repository, for example `bearing-lookup`.
2. Put every file and folder from this directory at the repository root (`index.html` must be at the root).
3. Repository Settings → Pages → Source: *Deploy from a branch* → branch `main`, folder `/ (root)`.
4. Open `https://<username>.github.io/bearing-lookup/` in Chrome on the phone.
5. Chrome menu (⋮) → **Install app** / **Add to Home screen**. The bearing icon appears, and it opens
   without the browser bar.

The paths are all relative, so it works at a domain root and at a repository subpath alike.

## Updating the app later

The app's source is the hosted File project (`src/App.tsx`, `src/main.tsx`, `src/style.css`), which is
built by the Files compiler. To ship a change here:

1. Edit and publish the File project.
2. Re-export its compiled `main.js` and `main.css` from the published revision (the asset host behind
   the published page serves both, with the revision's lease token).
3. Rewrite the 13 `url("https://…/assets/…")` font references in `main.css` to `url("assets/…")`.
4. Bump `VERSION` in `sw.js` (for example `bearing-v5`) so installed copies fetch the new files
   instead of serving the old ones from cache.

## Notes

- `index.html` defines a small `window.instinctFile` shim. The hosted build runs inside the Files
  viewer, which supplies that object (route, asset URL, live data, agent requests); standalone there
  is no viewer, so the page supplies a local-only version. The app makes no requests of its own.
- Fonts, icon files and the service worker are same-origin, so the app works fully offline after the
  first visit.
