// Shared by the Pages build and the unbuilt site preview.
import {items} from './profile.js?v=links-20261214';
import {works} from './works.js?v=twins-20261204';

export function renderChapters() {
 const selected = works.filter(p=>['kdd-digital-twins','adolescent-twins-paper','hero-evaluation','congestion-pricing','nova'].includes(p.id));
 const list=`<div class="selected-work"><div class="selected-work-heading"><h3>Selected work</h3><a href="https://scholar.google.com/citations?user=uGJCTdgAAAAJ" target="_blank" rel="noopener">Google Scholar</a></div>${selected.map(p=>`<article class="work-row"><div class="work-row-meta"><span>${p.year==='PROJECT'?'PROJECT':p.year}</span><span class="work-badge ${p.status==='Oral'?'oral':''}">${p.status}</span></div><div><h4><a href="${p.links[0].url}"${p.links[0].url.startsWith('http')?' target="_blank" rel="noopener"':''}>${p.title}</a></h4><p>${p.id==='kdd-digital-twins'?'Conference paper · ':p.id==='adolescent-twins-paper'?'Journal manuscript · ':''}${p.venue}</p></div></article>`).join('')}</div>`;
 const portrait='<figure class="portrait"><img decoding="async" fetchpriority="low" src="./assets/portrait.png" alt="Olivia Zhang traveling in Yunnan" width="600" height="750"><figcaption>Traveling in Yunnan · Photo by my friend Leyao</figcaption></figure>';
 return items.map(item=>`<section id="${item.id}" class="chapter ${item.id}" aria-labelledby="title-${item.id}"><div class="chapter-label">${item.kicker}</div><div class="chapter-content">${item.id==='about'?portrait:''}<h2 id="title-${item.id}" tabindex="-1">${item.heading}</h2><div class="section-copy">${item.body}</div>${item.id==='publications'?list:''}</div></section>`).join('');
}
