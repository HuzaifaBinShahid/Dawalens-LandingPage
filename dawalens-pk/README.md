# dawalens.pk

The live site at https://dawalens.pk, hosted on Netlify (project `gilded-nougat-1a504c`).

- `site/` is exactly what gets uploaded. Preview it with `node dawalens-pk/preview.mjs`.
- `site/index.html` is the home page, saved from the live site on 3 December 2026.
- The four help pages are generated. Edit `../lib/policies.ts`, `../lib/contact.ts` or `src/`, then run `node dawalens-pk/build.mjs`.
- Extra addresses such as `/privacy-policy` are listed in `ALIASES` in `build.mjs`, which writes `site/_redirects`.

## Publish
In Netlify open the project, go to **Deploys**, and drag the whole `site` folder onto the upload area.
Netlify replaces the whole site with that folder. The previous deploy stays in the list and can be published again.

## Publishing from GitHub instead
Link the Netlify project to this repository, production branch `main`, base directory `dawalens-pk`,
publish directory `dawalens-pk/site`, build command empty. After that, merging into `main` publishes the site.
Run the build script before committing, because Netlify publishes `site/` as it is.
