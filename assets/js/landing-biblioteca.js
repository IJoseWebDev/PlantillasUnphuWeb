(() => {
 'use strict';
 const events=window.BIBLIOTECA_EVENTS;
 const decades=[['1960','Los inicios','M4 5h6l2 2 2-2h6v14h-6l-2 2-2-2H4z M12 7v14'],['1970','Crecimiento','m3 6 9-4 9 4-9 4z M3 11l9 4 9-4 M3 16l9 4 9-4'],['1980','Expansión','M3 20v-4h18v4 M7 16V9h10v7 M5 9l7-6 7 6'],['1990','Automatización','M3 4h18v13H3z M8 21h8 M12 17v4'],['2000','Recursos digitales','M5 3h14v18H5z M8 7h8 M8 11h8 M8 15h5'],['2010','Conectividad','M2 8a16 16 0 0 1 20 0 M5 12a11 11 0 0 1 14 0 M8 16a6 6 0 0 1 8 0 M12 20h.01'],['2020','Nuevos horizontes','m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z']];
 const $=s=>document.querySelector(s), tabs=$('.bib-decades'),cards=$('.bib-cards'),dots=$('.bib-dots'),dialog=$('.bib-dialog');
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const img=e=>e.image?`<img src="../assets/images/biblioteca/${e.image.image}" alt="${escape(e.image.source.replace(/\.[^.]+$/,''))}" loading="lazy">`:`<div class="bib-card__placeholder"><strong>${e.year}</strong><span>Memoria de la biblioteca</span></div>`;
 let selected=0,page=0,opener;
 tabs.innerHTML=decades.map(([year,label,path],i)=>`<button class="bib-decade" id="decade-${year}" type="button" role="tab" aria-controls="decade-panel" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-index="${i}"><div class="bib-decade__surface"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg><strong>${year}</strong><span>${label}</span></div></button>`).join('');
 function render(){
  const [year,label]=decades[selected],list=events.filter(e=>Math.floor(e.year/10)*10===Number(year)),pages=Math.ceil(list.length/3);
  tabs.querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-selected',String(i===selected));b.tabIndex=i===selected?0:-1;});
  $('#decade-panel').setAttribute('aria-labelledby','decade-'+year);
  $('#decade-label').textContent='DÉCADA DE '+year;
  $('#decade-title').textContent=label;
  cards.innerHTML=list.slice(page*3,page*3+3).map(e=>`<article class="bib-card"><div class="bib-card__media">${img(e)}</div><div class="bib-card__body"><span class="bib-year">${e.year}</span><h4>${escape(e.title)}</h4><p class="bib-card__summary">${escape(e.text)}</p><button class="bib-read" type="button" data-event="${e.id}" aria-label="Leer más: ${escape(e.title)}">Leer acontecimiento <span aria-hidden="true">↗</span></button></div></article>`).join('');
  dots.innerHTML=Array.from({length:pages},(_,i)=>`<button type="button" data-page="${i}" aria-label="Página ${i+1}" aria-current="${i===page}"></button>`).join('');
  $('[data-direction="-1"]').disabled=page===0;
  $('[data-direction="1"]').disabled=page===pages-1;
  $('.bib-status').textContent=`${year} · Acontecimientos ${page*3+1}–${Math.min(page*3+3,list.length)} de ${list.length}`;
 }
 function select(i,focus){selected=i;page=0;render();if(focus)tabs.children[i].focus();}
 tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)select(Number(b.dataset.index));});
 tabs.addEventListener('keydown',e=>{let i=selected;if(['ArrowRight','ArrowDown'].includes(e.key))i=(i+1)%7;else if(['ArrowLeft','ArrowUp'].includes(e.key))i=(i+6)%7;else if(e.key==='Home')i=0;else if(e.key==='End')i=6;else return;e.preventDefault();select(i,true);});
 $('#decade-panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||(b.dataset.page===undefined&&b.dataset.direction===undefined))return;if(b.dataset.page!==undefined)page=Number(b.dataset.page);else if(b.dataset.direction)page+=Number(b.dataset.direction);render();if(b.dataset.page!==undefined)dots.children[page].focus();});
 cards.addEventListener('click',e=>{const b=e.target.closest('[data-event]');if(!b)return;opener=b;const event=events.find(x=>x.id===b.dataset.event);$('.bib-dialog__content').innerHTML=`<p class="bib-eyebrow">MEMORIA HISTÓRICA · ${event.year}</p><h2 id="detail-title">${escape(event.title)}</h2>${event.image?`<figure>${img(event)}<figcaption>Archivo fotográfico de la Biblioteca UNPHU</figcaption></figure>`:''}<p>${escape(event.text)}</p>`;dialog.showModal();});
 $('.bib-dialog__close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>opener?.focus());
 render();
})();
