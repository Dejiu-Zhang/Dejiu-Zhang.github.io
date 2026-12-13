import { cp, mkdir, rm, writeFile, readFile, readdir, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

import { renderChapters } from '../site/chapters.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'dist');
// Deploy only the current homepage and the original downloadable documents.
// The earlier Astro pages in src/ remain in Git but are never part of this output.
await access(join(root, 'site/index.html'));
await access(join(root, 'public/cv.pdf'));
await access(join(root, 'public/resources'));
await rm(output, { recursive: true, force: true });
await cp(join(root, 'site'), output, { recursive: true });
// Serve working chapter links and publications before the 3D engine starts.
const indexPath = join(output, 'index.html');
const template = await readFile(indexPath, 'utf8');
const marker = '<div id="chapters"></div>';
if (!template.includes(marker)) throw new Error('Missing chapter container');
// Give the complete module graph a shared, content-derived path. Keep the
// unversioned copies for visitors whose browsers cached an earlier index.
const hash = createHash('sha256');
const files = [];
for (const dir of ['', 'vendor']) {
  const names = await readdir(join(output, dir));
  for (const name of names.sort().filter(name => /\.m?js$/.test(name))) {
    const file = join(dir, name);
    hash.update(file).update(await readFile(join(output, file)));
    files.push(file);
  }
}
const modules = 'modules-' + hash.digest('hex').slice(0, 12);
await mkdir(join(output, modules, 'vendor'), { recursive: true });
await Promise.all(files.map(file => cp(join(output, file), join(output, modules, file))));
const page = template.replace(/"\.\/((?:vendor\/)?[\w.-]+\.m?js)(?=[?"])/g, `"./${modules}/$1`);
await writeFile(indexPath, page.replace(marker, () => `<div id="chapters">${renderChapters()}</div>`));
await cp(join(root, 'public/cv.pdf'), join(output, 'cv.pdf'));
await cp(join(root, 'public/resources'), join(output, 'resources'), { recursive: true });
await writeFile(join(output, '.nojekyll'), '');

// Keep old chapter bookmarks useful without publishing the former page designs.
for (const [route, chapter] of Object.entries({
  research: 'research', contact: 'contact', resources: 'resources',
})) {
  const destination = `/#${chapter}`;
  await mkdir(join(output, route), { recursive: true });
  await writeFile(join(output, route, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Olivia Zhang</title><meta http-equiv="refresh" content="0;url=${destination}">
<link rel="canonical" href="https://dejiu-zhang.github.io/${destination.slice(1)}"></head>
<body><a href="${destination}">Continue to Olivia’s homepage</a></body></html>\n`);
}
console.log('Built the disc homepage, CV, original notes, and chapter redirects in dist/.');
