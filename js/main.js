document.documentElement.classList.add('js');
// nav scroll state + mobile toggle
const nav=document.querySelector('.nav');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>30),{passive:true});
const tgl=document.querySelector('.nav__toggle'),links=document.querySelector('.nav__links');
const setMenu=(open)=>{
  tgl.classList.toggle('open',open);links.classList.toggle('open',open);
  document.body.style.overflow=open?'hidden':'';
};
tgl?.addEventListener('click',()=>setMenu(!links.classList.contains('open')));
links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

// reveal on scroll
const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// timeline: rellena el riel al entrar en vista
document.querySelectorAll('.timeline').forEach(tl=>{
  const fill=tl.querySelector('.timeline__fill');if(!fill)return;
  const grow=()=>fill.style.height=(tl.offsetHeight-12)+'px';
  new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){grow();o.disconnect()}}),{threshold:.15}).observe(tl);
  addEventListener('resize',()=>{if(parseInt(fill.style.height))grow()});
});

// gallery tabs: cambia entre paneles Fotos / Videos
document.querySelectorAll('[data-panel]').forEach(t=>t.addEventListener('click',e=>{
  e.preventDefault();
  document.querySelectorAll('[data-panel]').forEach(x=>x.classList.toggle('active',x===t));
  document.querySelectorAll('.gal-panel').forEach(p=>{
    p.hidden=(p.id!=='panel-'+t.dataset.panel);
    if(!p.hidden)p.querySelectorAll('.reveal').forEach(r=>r.classList.add('in'));
  });
}));

// lightbox (fotos + videos de YouTube)
(function(){
  const lb=document.getElementById('lightbox');if(!lb)return;
  const inner=document.getElementById('lbInner'),prev=document.getElementById('lbPrev'),next=document.getElementById('lbNext');
  let group=[],idx=0;
  const render=()=>{
    const el=group[idx],yt=el.dataset.yt;
    inner.innerHTML=yt
      ? `<div class="ratio"><iframe src="https://www.youtube.com/embed/${yt}?autoplay=1&rel=0" allow="autoplay; encrypted-media" allowfullscreen></iframe></div>`
      : `<img src="${el.dataset.img}" alt="">`;
    const multi=group.length>1;prev.style.display=next.style.display=multi?'':'none';
  };
  const open=(tile)=>{
    group=[...tile.closest('.gal-grid').querySelectorAll('.gal-tile')];
    idx=group.indexOf(tile);render();lb.classList.add('open');document.body.style.overflow='hidden';
  };
  const close=()=>{lb.classList.remove('open');inner.innerHTML='';document.body.style.overflow=''};
  document.querySelectorAll('.gal-tile').forEach(t=>t.addEventListener('click',()=>open(t)));
  prev.onclick=()=>{idx=(idx-1+group.length)%group.length;render()};
  next.onclick=()=>{idx=(idx+1)%group.length;render()};
  document.getElementById('lbClose').onclick=close;
  lb.addEventListener('click',e=>{if(e.target===lb)close()});
  addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')close();if(e.key==='ArrowLeft')prev.onclick();if(e.key==='ArrowRight')next.onclick();});
})();

// contact form (demo — no backend en la maqueta)
document.querySelector('#contactForm')?.addEventListener('submit',e=>{
  e.preventDefault();
  const b=e.target.querySelector('button[type=submit]');
  b.textContent='¡Mensaje enviado! Gracias 🙌';b.disabled=true;
  e.target.reset();
  setTimeout(()=>{b.textContent='Enviar mensaje';b.disabled=false},4000);
});
