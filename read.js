const chapters=window.SF_CHAPTERS||[];
const FREE_CHAPTERS=3;
const AMAZON_URL='https://www.amazon.com/dp/B0HGKL1WRP';
const requestedChapter=+location.hash.replace('#chapter-','');
if(requestedChapter>FREE_CHAPTERS&&requestedChapter<=21)location.replace(AMAZON_URL);
const list=document.querySelector('#chapterList'),body=document.querySelector('#chapterBody'),title=document.querySelector('#chapterTitle'),label=document.querySelector('#chapterLabel'),aside=document.querySelector('#chapters');
const saved=Number(localStorage.getItem('sfChapter')||1);
let current=Math.max(0,Math.min(chapters.length-1,(+location.hash.replace('#chapter-','')||saved)-1));
let fontSize=Math.max(16,Math.min(28,Number(localStorage.getItem('sfFont')||21)));
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function paragraphs(text){return text.split(/\n\s*\n/).map(p=>p.trim()==='---'?'<hr>':`<p>${esc(p).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>')}</p>`).join('')}
function drawList(){list.innerHTML=chapters.slice(0,FREE_CHAPTERS).map((c,i)=>`<button class="chapter-link${i===current?' active':''}" data-i="${i}"><span>${String(c.number).padStart(2,'0')}</span><b>${esc(c.title.replace(/^Chapter [^—]+ — /,''))}</b></button>`).join('')+`<a class="chapter-buy" data-cta-location="reader_chapter_menu" href="${AMAZON_URL}" target="_blank" rel="noopener">Get Chapters 4–21 on Amazon →</a>`;list.querySelectorAll('button').forEach(b=>b.onclick=()=>select(+b.dataset.i))}
function purchasePanel(){return `<div class="purchase-gate"><p class="chapter-label">Continue the story</p><h3>Chapters 4–21 are in the complete edition.</h3><p>Own the full <em>Surviving Florida</em> book and follow the war for Palm Haven through Chapter 21.</p><a class="buy-button" data-cta-location="reader_chapter3_end" href="${AMAZON_URL}" target="_blank" rel="noopener">Continue Reading on Amazon</a></div>`}
function render(historyMode='replace'){if(current>=FREE_CHAPTERS)current=FREE_CHAPTERS-1;const c=chapters[current];label.textContent=`Free preview • Chapter ${c.number} of ${FREE_CHAPTERS}`;title.textContent=c.title.replace(/^Chapter [^—]+ — /,'');body.innerHTML=paragraphs(c.body)+(current===FREE_CHAPTERS-1?purchasePanel():'');body.style.fontSize=`${fontSize}px`;document.querySelector('#prev').disabled=current===0;document.querySelector('#next').disabled=current===FREE_CHAPTERS-1;if(historyMode==='push')history.pushState({chapter:c.number},'',`#chapter-${c.number}`);else if(historyMode==='replace')history.replaceState({chapter:c.number},'',`#chapter-${c.number}`);localStorage.setItem('sfChapter',c.number);drawList();document.title=`${c.title} — Surviving Florida`;window.scrollTo({top:Math.max(0,document.querySelector('#reader').offsetTop-document.querySelector('header').offsetHeight-3),behavior:'smooth'})}
function select(i){current=i;const c=chapters[current];window.sfTrack?.('chapter_select',{chapter_number:c.number,chapter_title:c.title.replace(/^Chapter [^—]+ — /,'')});aside.classList.remove('open');document.querySelector('#chaptersBtn').setAttribute('aria-expanded','false');render('push')}
function setFont(delta){fontSize=Math.max(16,Math.min(28,fontSize+delta));localStorage.setItem('sfFont',fontSize);body.style.fontSize=`${fontSize}px`}
document.querySelector('#chaptersBtn').onclick=()=>{aside.classList.add('open');document.querySelector('#chaptersBtn').setAttribute('aria-expanded','true')};
document.querySelector('#closeChapters').onclick=()=>aside.classList.remove('open');
document.querySelector('#prev').onclick=()=>current>0&&select(current-1);
document.querySelector('#next').onclick=()=>current<FREE_CHAPTERS-1&&select(current+1);
document.querySelector('#smaller').onclick=()=>setFont(-1);
document.querySelector('#larger').onclick=()=>setFont(1);
document.querySelector('#theme').onclick=()=>{document.body.classList.toggle('night');localStorage.setItem('sfTheme',document.body.classList.contains('night')?'night':'paper')};
if(localStorage.getItem('sfTheme')==='night')document.body.classList.add('night');
document.querySelector('#topBtn').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('#progress').style.width=`${max?scrollY/max*100:0}%`;document.querySelector('#topBtn').classList.toggle('show',scrollY>500)});
addEventListener('popstate',()=>{const n=+location.hash.replace('#chapter-','');if(n>=1&&n<=FREE_CHAPTERS){current=n-1;render('none')}});
render();
