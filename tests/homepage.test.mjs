import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {items, discArt} from '../site/profile.js';
import {works} from '../site/works.js';
import {renderChapters} from '../site/chapters.js';

const source = path => readFile(new URL('../site/'+path, import.meta.url), 'utf8');
const html = await source('index.html');
const chapters = renderChapters();
const preloads = new Set([...html.matchAll(/as="image" href="([^"]+)"/g)].map(m=>m[1]));
for(const {id} of items){
  assert.ok(chapters.includes('id="'+id+'"'));
  assert.ok(preloads.has(discArt[id].src));
}
for(const work of works)assert.ok(chapters.includes('href="'+work.links[0].url+'"'));
for(const file of ['motion.js','timeline.js','chapters.js']){
  const src = await source(file);
  assert.doesNotMatch(src,/loading="lazy"/);
  for(const [,photo] of src.matchAll(/([a-z0-9-]+\.(?:jpg|avif|png))\b/g)){
    assert.ok(preloads.has('./assets/'+photo),photo+' should load during the opening');
  }
}
assert.doesNotMatch(html+chapters,/↗/);
assert.doesNotMatch(html,/<header[^>]* inert/);
console.log('Static chapters, publication links and early image requests passed.');
