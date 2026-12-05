// Botanical illustrations and layout are scoped to the Research chapter.
const illustrations = {
  "daisy": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(0 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(51.42857142857143 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(102.85714285714286 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(154.28571428571428 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(205.71428571428572 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(257.14285714285717 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(308.57142857142856 60 60)\"/><circle cx=\"60\" cy=\"60\" r=\"18\" fill=\"#ffc947\"/></svg>",
  "tulip": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M61 103V55\" stroke=\"#61bbb0\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M59 94C34 93 23 77 23 64C43 63 56 77 59 94ZM64 92C87 91 100 73 99 62C77 63 65 77 64 92Z\" fill=\"#80cabb\"/><path d=\"M22 27C24 8 42 14 48 30C53 8 70 7 75 29C88 10 103 19 100 37C98 63 81 76 60 76C37 76 21 60 22 27Z\" fill=\"#ff7893\"/></svg>",
  "blossom": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#ffbfd0\" transform=\"rotate(0 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#ffbfd0\" transform=\"rotate(72 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#ffbfd0\" transform=\"rotate(144 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#ffbfd0\" transform=\"rotate(216 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#ffbfd0\" transform=\"rotate(288 60 60)\"/><ellipse cx=\"60\" cy=\"53\" rx=\"5\" ry=\"9\" fill=\"#df5685\" transform=\"rotate(0 60 60)\"/><ellipse cx=\"60\" cy=\"53\" rx=\"5\" ry=\"9\" fill=\"#df5685\" transform=\"rotate(72 60 60)\"/><ellipse cx=\"60\" cy=\"53\" rx=\"5\" ry=\"9\" fill=\"#df5685\" transform=\"rotate(144 60 60)\"/><ellipse cx=\"60\" cy=\"53\" rx=\"5\" ry=\"9\" fill=\"#df5685\" transform=\"rotate(216 60 60)\"/><ellipse cx=\"60\" cy=\"53\" rx=\"5\" ry=\"9\" fill=\"#df5685\" transform=\"rotate(288 60 60)\"/></svg>",
  "blueflower": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#7c9ef6\" transform=\"rotate(0 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#7c9ef6\" transform=\"rotate(72 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#7c9ef6\" transform=\"rotate(144 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#7c9ef6\" transform=\"rotate(216 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#7c9ef6\" transform=\"rotate(288 60 60)\"/><circle cx=\"60\" cy=\"60\" r=\"14\" fill=\"#ffe697\"/></svg>",
  "strawberry": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M29 36C39 25 49 29 60 33C72 27 88 28 97 43C112 67 77 103 60 108C41 102 9 65 29 36Z\" fill=\"#f56881\"/><path d=\"M60 39C44 42 32 34 38 27C42 22 51 26 55 29C47 12 59 9 64 25C71 9 83 15 73 30C95 23 101 37 80 40C73 49 62 46 60 39Z\" fill=\"#65beb7\"/><g fill=\"#fff1d8\"><ellipse cx=\"41\" cy=\"54\" rx=\"4\" ry=\"7\" transform=\"rotate(18 41 54)\"/><ellipse cx=\"79\" cy=\"61\" rx=\"4\" ry=\"7\" transform=\"rotate(-15 79 61)\"/><ellipse cx=\"59\" cy=\"83\" rx=\"4\" ry=\"7\"/></g></svg>",
  "cherries": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M39 78C47 58 53 38 55 22M80 80C72 53 63 34 55 22\" stroke=\"#995276\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M56 23C71 8 95 14 103 27C85 41 70 36 56 23Z\" fill=\"#73c3bd\"/><circle cx=\"33\" cy=\"84\" r=\"24\" fill=\"#ed6385\"/><circle cx=\"85\" cy=\"86\" r=\"24\" fill=\"#e84f78\"/></svg>",
  "cat": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"65\" cy=\"70\" rx=\"44\" ry=\"35\" fill=\"#fff1dc\"/><path d=\"M53 38L58 17Q65 11 78 40\" fill=\"#ee9a79\"/><path d=\"M17 45L16 26Q21 20 42 38\" fill=\"#ee9a79\"/><ellipse cx=\"38\" cy=\"62\" rx=\"28\" ry=\"27\" fill=\"#fff1dc\"/><path d=\"M23 65Q29 72 35 64M47 62Q53 68 59 59\" stroke=\"#41466b\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M102 66C113 89 83 111 61 100C49 94 56 82 69 88C84 94 94 85 96 78\" fill=\"#ee9a79\"/><ellipse cx=\"32\" cy=\"88\" rx=\"18\" ry=\"8\" fill=\"#fff5e7\"/><path d=\"M38 73L42 75L39 78Z\" fill=\"#ecb3aa\"/></svg>",
  "bunny": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"40\" cy=\"38\" rx=\"17\" ry=\"34\" fill=\"#fff5e8\" transform=\"rotate(-12 40 38)\"/><ellipse cx=\"79\" cy=\"38\" rx=\"17\" ry=\"34\" fill=\"#fff5e8\" transform=\"rotate(12 79 38)\"/><ellipse cx=\"40\" cy=\"35\" rx=\"7\" ry=\"23\" fill=\"#ffb7c8\" transform=\"rotate(-12 40 35)\"/><ellipse cx=\"79\" cy=\"35\" rx=\"7\" ry=\"23\" fill=\"#ffb7c8\" transform=\"rotate(12 79 35)\"/><ellipse cx=\"60\" cy=\"81\" rx=\"39\" ry=\"32\" fill=\"#fff5e8\"/><circle cx=\"45\" cy=\"80\" r=\"5\" fill=\"#424669\"/><circle cx=\"77\" cy=\"80\" r=\"5\" fill=\"#424669\"/><path d=\"M58 89Q61 86 64 89L61 92Z\" fill=\"#edb3ba\"/></svg>",
  "bird": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M43 94V106M73 94V106\" stroke=\"#7385b0\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M12 66Q-1 43 16 45L32 59C37 18 75 10 95 33C111 52 99 86 77 96C47 110 23 91 12 66Z\" fill=\"#9cb6f6\"/><path d=\"M32 68C44 64 60 45 71 53C88 71 54 98 35 85C27 80 26 74 32 68Z\" fill=\"#7a9ae8\"/><circle cx=\"82\" cy=\"43\" r=\"5\" fill=\"#374365\"/><path d=\"M97 44Q113 37 117 49Q110 61 98 55Z\" fill=\"#ffc182\"/></svg>",
  "mushroom": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M48 58L42 94Q40 112 62 112Q84 111 80 94L72 56Z\" fill=\"#fff0d4\"/><path d=\"M9 63C15 42 35 13 61 12C85 13 106 42 111 62C115 79 87 76 61 74C34 74 7 83 9 63Z\" fill=\"#f47f71\"/><g fill=\"#fff1dd\"><ellipse cx=\"60\" cy=\"34\" rx=\"13\" ry=\"15\"/><ellipse cx=\"31\" cy=\"58\" rx=\"11\" ry=\"12\"/><ellipse cx=\"89\" cy=\"57\" rx=\"11\" ry=\"12\"/></g></svg>"
};
const icon = (name, extra = '') => '<span class="research-sticker ' + extra + '" aria-hidden="true">' + illustrations[name] + '</span>';
function decorateResearch() {
  const section = document.getElementById('research');
  if (!section) return false;
  if (section.dataset.illustrated === 'true') return true;
  const content = section.querySelector('.chapter-content');
  const copy = section.querySelector('.section-copy');
  const heading = content?.querySelector('h2');
  const lead = copy?.querySelector('.lead');
  const entries = [...section.querySelectorAll('.entry')];
  if (!content || !copy || !heading || !lead || entries.length !== 3) return false;
  section.dataset.illustrated = 'true';
  const intro = document.createElement('div');
  intro.className = 'research-intro';
  heading.before(intro);
  intro.append(heading, lead);
  intro.insertAdjacentHTML('beforeend', '<div class="research-intro-art" aria-hidden="true">' + icon('daisy') + icon('bird') + '</div>');
  const grid = document.createElement('div');
  grid.className = 'research-cards';
  const concepts = [
    {name:'blueflower', theme:'blue', label:'01 / EVALUATE', href:'https://arxiv.org/abs/2606.29784', cta:'Read HERO'},
    {name:'tulip', theme:'pink', label:'02 / UNDERSTAND', href:'https://www.sciencedirect.com/science/article/abs/pii/S0965856426001072', cta:'Read the congestion pricing paper'},
    {name:'bunny', theme:'lilac', label:'03 / SIMULATE', href:'./papers/adolescent-digital-twins/', cta:'Explore adolescent digital twins'}
  ];
  entries.forEach((entry, i) => {
    const concept = concepts[i];
    entry.classList.add('research-card', 'research-card-' + concept.theme);
    entry.querySelector('.entry-index')?.remove();
    const body = entry.querySelector('div');
    body.classList.add('research-card-body');
    entry.insertAdjacentHTML('afterbegin', '<div class="research-card-top"><span class="research-card-label">' + concept.label + '</span>' + icon(concept.name) + '</div>');
    const title = body.querySelector('h2');
    if (title) {
      const h3 = document.createElement('h3');
      h3.textContent = title.textContent;
      title.replaceWith(h3);
    }
    const action = document.createElement('a');
    action.className = 'research-paper-link';
    action.href = concept.href;
    action.textContent = concept.cta;
    if (concept.href.startsWith('https:')) { action.target = '_blank'; action.rel = 'noopener noreferrer'; }
    action.insertAdjacentHTML('beforeend', '<span aria-hidden="true"> ↗</span>');
    body.append(action);
    grid.append(entry);
  });
  copy.append(grid);
  const footer = document.createElement('div');
  footer.className = 'research-garden';
  footer.setAttribute('aria-hidden','true');
  footer.innerHTML = Object.keys(illustrations).map(name => icon(name)).join('');
  copy.append(footer);
  return true;
}
if (!decorateResearch()) {
  const chapters = document.getElementById('chapters');
  if (chapters) {
    const observer = new MutationObserver(() => { if (decorateResearch()) observer.disconnect(); });
    observer.observe(chapters, {childList:true, subtree:true});
  }
}
