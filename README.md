# Protein language-model scores for single substitutions

Protein language models score amino-acid substitutions from the sequence alone. The study examines whether the scores reflect fold stability or binding to a partner.

Page of the study: https://peterponyu.github.io/a3-site/. Archive: https://doi.org/10.5281/zenodo.23101189 (CC BY 4.0).

## Files

The page is plain HTML, CSS and JavaScript in `docs/`. There is nothing to build.

- `index.html`, `style.css`: the page
- `plate.js`: the drawing: all substitutions in human ubiquitin, with the BLOSUM62 matrix, textbook properties of the residues and the secondary structure of PDB entry 1UBQ
- `theme.js`: light and dark
- `fonts/`: small subsets of open fonts, licence in `fonts/OFL.txt`
- `results/`, `methods/`, `evidence/`, `claims/`: old addresses that lead to a section of the page
- `404.html`, `icon.svg`, `og.png` (preview picture)

## Look, check, publish

```bash
node pages-gateway-tests/serve.mjs   # http://127.0.0.1:4173/a3-site/
node scripts/check.mjs               # files, links and numbers
cd pages-gateway-tests && npm ci && npx playwright install chromium && npm test
```

A push to `main` runs the check and publishes `docs/`. `scripts/site.mjs` lists the links and numbers that the page may contain; a new one has to be added there.

The address of the site is written in the heads of the pages, in `docs/404.html` (`<base>`) and in `scripts/site.mjs`.
