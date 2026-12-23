/** What this site may contain. Used by check.mjs before publishing and by the browser tests. */
export const base = '/a3-site/';
export const repository = 'https://github.com/PeterPonyu/a3-site';
export const archive = 'https://doi.org/10.5281/zenodo.23101189';

/** Every address outside this site that a page may link to. */
export const links = ['https://peterponyu.github.io/', repository, `${repository}/tree/site-2026-12`, archive];

/** Old addresses and the section that has taken their place. */
export const forwards = { 'results/': 'score', 'methods/': 'study', 'evidence/': 'fold', 'claims/': 'study' };

/** Every number in the text. The study is not published, so none of them is a result; a new one has to be added here on purpose. */
export const numbers = [
  '1', '76', '20', '30', '44', // positions and residues of ubiquitin
  '62', '0', '2', '3', '4', '7', // BLOSUM62 and its scale; pH 7
  '1972', '1982', // tables of volume and hydropathy
  '10', '100', '1000', '2.3', '4.6', '6.9', // natural logarithms
  '2026.10.02', '2026', '4.0', '404', // version and licence of the archive; the 404 page
];

/** Words that would announce a result or a submission. */
export const words = /unpublished results|未发表|\bSOTA\b|AUROC|under review|submitted to|manuscript under|cite this manuscript|biorxiv|bibtex/i;
