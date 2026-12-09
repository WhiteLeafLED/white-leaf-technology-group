/* The Science Behind It: slide viewers (scroll-snap strip + prev/next + counter). No dependencies. */
(()=>{
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-sci-viewer]').forEach(v=>{
  const track=v.querySelector('.sci-track');
  const slides=[...track.children];
  const count=v.querySelector('.sci-count');
  const prev=v.querySelector('.sci-prev');
  const next=v.querySelector('.sci-next');
  const n=slides.length;
  const cur=()=>Math.max(0,Math.min(n-1,Math.round(track.scrollLeft/Math.max(1,track.clientWidth))));
  const upd=()=>{
    const i=cur();
    count.textContent=(i+1)+' / '+n;
    prev.disabled=i===0;
    next.disabled=i===n-1;
  };
  let want=null,timer=0;
  const base=()=>want===null?cur():want;
  const go=i=>{
    i=Math.max(0,Math.min(n-1,i));
    want=i; clearTimeout(timer); timer=setTimeout(()=>{want=null;upd();},rm?50:700);
    track.scrollTo({left:i*track.clientWidth,behavior:rm?'auto':'smooth'});
  };
  prev.addEventListener('click',()=>go(base()-1));
  next.addEventListener('click',()=>go(base()+1));
  track.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
  track.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'){e.preventDefault();go(base()+1);}
    else if(e.key==='ArrowLeft'){e.preventDefault();go(base()-1);}
    else if(e.key==='Home'){e.preventDefault();go(0);}
    else if(e.key==='End'){e.preventDefault();go(n-1);}
  });
  addEventListener('resize',()=>track.scrollTo({left:cur()*track.clientWidth,behavior:'auto'}));
  /* Back to slide 1 whenever the panel is opened again. */
  const panel=v.closest('.nav-panel');
  if(panel&&'MutationObserver' in window){
    new MutationObserver(()=>{ if(panel.classList.contains('is-active')){ track.scrollLeft=0; upd(); } }).observe(panel,{attributes:true,attributeFilter:['class']});
  }
  upd();
});
})();
