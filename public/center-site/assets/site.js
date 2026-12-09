const imgAssets={"/images/center/window-rehab-space.jpg": "/center-site/assets/window-rehab-space.jpg", "/images/brand/logo-symbol-pure.png": "/center-site/assets/3142d7c8b42989ecf916.webp", "/images/center/main-space-2.png": "/center-site/assets/707535fcd334e43481ba.webp", "/images/center/main-space-1.png": "/center-site/assets/b6a3899c706c21f82f7c.webp", "/images/center/main-space-3.png": "/center-site/assets/43923f14f423410279f8.webp", "/images/center/consultation-room.png": "/center-site/assets/17dfc137c75ff418a680.webp", "/images/center/detail.png": "/center-site/assets/c5a0417d6d8cdaaa578d.webp"};
  document.addEventListener('click',e=>{
    const t=e.target.closest('button');
    if(!t)return;
    if(t.getAttribute('aria-controls')==='home-menu'){const m=t.closest('header').querySelector('nav');const open=t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',open);m.style.display=open?'grid':'';}
    if(t.parentElement.getAttribute('aria-label')==='메인 슬라이드 바꾸기'){const n=[...t.parentElement.children].indexOf(t);const p=['/images/center/main-space-1.png','/images/center/main-space-2.png','/images/center/main-space-3.png','/images/center/window-rehab-space.jpg'][n];const a=t.closest('section').querySelector('img');const slides=[
 ['일상이 편안해지는','운동','걷기부터 다시 하고 싶은 운동까지','재활 전문가가 개개인의 속도에 맞춰 1:1로 지도합니다'],
 ['나에게 맞는','재활운동','움직임과 체형을 살펴봅니다','평가를 바탕으로 필요한 운동을 고릅니다'],
 ['다시 즐기는','취미와 운동','다시 하고 싶은 활동이 있다면','그 동작에 필요한 힘부터 차근차근 키웁니다'],
 ['목표부터','함께 정합니다','평소 불편한 동작부터 다시 하고 싶은 일까지','담당 선생님과 함께 목표로 나아갑니다']
 ]; const slide=slides[n];const section=t.closest('section');if(a&&imgAssets[p]&&slide){
 a.src=imgAssets[p];a.alt=t.getAttribute('aria-label')||'';
 const h=section.querySelector('h1');h.replaceChildren(slide[0],document.createElement('br'),slide[1]);
 const body=section.querySelector('[class*="heroBody"]');body.replaceChildren(slide[2],document.createElement('br'),slide[3]);
 }[...t.parentElement.children].forEach(x=>x.setAttribute('aria-pressed',x===t));}
  });

(()=>{
 const shell=document.getElementById('v5-shell'),menu=document.getElementById('v5-menu');
 const mobile=shell.querySelector('.v5-mobilemenu');
 const update=()=>{
 const path=location.pathname.replace(/\/$/,'')||'/';
 const fragment=location.hash.slice(1);
 for(const a of shell.querySelectorAll('a.v5-toplink')){
   const href=a.getAttribute('href').split('#')[0];
   if(href===path||href!=='/'&&path.startsWith(href+'/'))a.setAttribute('aria-current','page');
   else a.removeAttribute('aria-current');
 }
 if(path==='/contact')document.querySelectorAll('.v6-contactnav a').forEach(a=>{
   if(a.getAttribute('href')==='/contact#'+(fragment||'pricing'))a.setAttribute('aria-current','location');
   else a.removeAttribute('aria-current');
 });
 };
 const closeAll=()=>{menu.classList.remove('v5-menu-open');mobile.setAttribute('aria-expanded','false');for(const b of shell.querySelectorAll('.v5-disclose')){b.setAttribute('aria-expanded','false');b.nextElementSibling.hidden=true;}};
 window.addEventListener('hashchange',()=>{closeAll();update()}); update();
 mobile.addEventListener('click',()=>{const open=menu.classList.toggle('v5-menu-open');mobile.setAttribute('aria-expanded',String(open))});
 shell.addEventListener('click',e=>{const b=e.target.closest('.v5-disclose');if(!b)return;const next=b.nextElementSibling,open=next.hidden;for(const other of shell.querySelectorAll('.v5-disclose')){other.setAttribute('aria-expanded','false');other.nextElementSibling.hidden=true;}next.hidden=!open;b.setAttribute('aria-expanded',String(open));});
 document.addEventListener('click',e=>{if(!shell.contains(e.target))closeAll();const pic=e.target.closest('[data-view-photo]');if(!pic)return;const d=document.getElementById('v5-gallery-dialog');const src=imgAssets[pic.dataset.viewPhoto];if(!src)return;d.querySelector('img').src=src;d.querySelector('img').alt=pic.dataset.caption;d.querySelector('p').textContent=pic.dataset.caption;d.showModal();});
 document.getElementById('v5-gallery-dialog').querySelector('button').addEventListener('click',()=>document.getElementById('v5-gallery-dialog').close());
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&shell.contains(document.activeElement))closeAll();});
})();


(()=>{const media=matchMedia('(max-width:810px)'), links=[...document.querySelectorAll('a[href="https://map.naver.com/p/entry/place/2049088805?placePath=%2Fticket"]')];function setBooking(){for(const a of links)a.href=media.matches?'https://m.place.naver.com/place/2049088805/ticket':'https://map.naver.com/p/entry/place/2049088805?placePath=%2Fticket';}media.addEventListener('change',setBooking);setBooking();})();