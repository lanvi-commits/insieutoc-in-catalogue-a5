/* In Siêu Tốc — bản sao /in-catalogue-a5/: JS các section thân bài, lấy từ bản In Catalogue (assets/ist-catalogue.js), đổi selector sang id A5 (user 09/12) */

/* #ist-vs-tabs-js */
try{
/* CHANGE #ct-types-tabs: chuyển tab 6 loại catalogue (user 08/12) */
(function(){
  var box=document.querySelector('.ist-vs-tabs'); if(!box) return;
  var nav=box.querySelector('[role="tablist"]'), tabs=[].slice.call(nav.querySelectorAll('[role="tab"]'));
  var panels=tabs.map(function(t){ return document.getElementById(t.getAttribute('aria-controls')); });
  function show(i, focus){
    tabs.forEach(function(t,k){
      var on=k===i;
      t.setAttribute('aria-selected', on?'true':'false'); t.tabIndex=on?0:-1;
      if(on) panels[k].removeAttribute('hidden'); else panels[k].setAttribute('hidden','until-found');
    });
    if(focus) tabs[i].focus();
    if(nav.scrollWidth>nav.clientWidth){  /* mobile: tab đang chọn trượt vào giữa hàng */
      var t=tabs[i]; nav.scrollTo({left:Math.max(0,t.offsetLeft-(nav.clientWidth-t.offsetWidth)/2), behavior:'smooth'});
    }
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){ show(i,false); });
    t.addEventListener('keydown',function(ev){
      var k=ev.key, n=tabs.length, j=null;
      if(k==='ArrowDown'||k==='ArrowRight') j=(i+1)%n; else if(k==='ArrowUp'||k==='ArrowLeft') j=(i-1+n)%n;
      else if(k==='Home') j=0; else if(k==='End') j=n-1;
      if(j!==null){ ev.preventDefault(); show(j,true); }
    });
  });
  panels.forEach(function(p,i){ p.addEventListener('beforematch',function(){ show(i,false); }); });  /* Ctrl+F tìm thấy chữ trong tab ẩn */
  function fromHash(){ var i=panels.findIndex(function(p){ return '#'+p.id===location.hash; }); if(i>=0) show(i,false); }
  window.addEventListener('hashchange',fromHash); fromHash();
})();
}catch(e){console.error('#ist-vs-tabs-js',e);}

/* #ist-vs-spec-tabs-js */
try{
/* CHANGE #ct-spec-tabs: bấm ô quy cách nào chỉ hiện nội dung ô đó (user 08/12) */
(function(){
  var nav=document.querySelector('.ist-vs-specnav[role="tablist"]'); if(!nav) return;
  var tabs=[].slice.call(nav.querySelectorAll('[role="tab"]'));
  var panels=tabs.map(function(t){ return document.getElementById(t.getAttribute('aria-controls')); });
  function show(i, focus){
    tabs.forEach(function(t,k){
      var on=k===i;
      t.setAttribute('aria-selected', on?'true':'false'); t.tabIndex=on?0:-1;
      if(on) panels[k].removeAttribute('hidden'); else panels[k].setAttribute('hidden','until-found');
    });
    if(focus) tabs[i].focus();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(ev){ ev.preventDefault(); ev.stopPropagation(); show(i,false); });  /* không nhảy trang */
    t.addEventListener('keydown',function(ev){
      var k=ev.key, n=tabs.length, j=null;
      if(k==='ArrowRight'||k==='ArrowDown') j=(i+1)%n; else if(k==='ArrowLeft'||k==='ArrowUp') j=(i-1+n)%n;
      else if(k==='Home') j=0; else if(k==='End') j=n-1;
      else if(k===' '){ ev.preventDefault(); show(i,false); }
      if(j!==null){ ev.preventDefault(); show(j,true); }
    });
  });
  panels.forEach(function(p,i){ p.addEventListener('beforematch',function(){ show(i,false); }); });  /* Ctrl+F / link #id */
  function fromHash(){ var i=panels.findIndex(function(p){ return '#'+p.id===location.hash; }); if(i>=0) show(i,false); }
  window.addEventListener('hashchange',fromHash); fromHash();
})();
}catch(e){console.error('#ist-vs-spec-tabs-js',e);}

/* #ist-vs-wc-img-js */
try{
/* CHANGE #ct-wc-img: mở lý do nào thì hiện ảnh của lý do đó (đóng hết thì giữ ảnh cuối) (user 08/12) */
(function(){
  var box=document.querySelector('.ist-vs-wc'); if(!box) return;
  var ds=[].slice.call(box.querySelectorAll('.ist-vs-wc-i')), imgs=box.querySelectorAll('.ist-vs-wc-img');
  ds.forEach(function(d,k){ d.addEventListener('toggle',function(){ if(!d.open) return;
    [].forEach.call(imgs,function(im,j){ var on=j===k; im.classList.toggle('is-on',on); if(on){ im.removeAttribute('aria-hidden'); im.loading='eager'; } else im.setAttribute('aria-hidden','true'); }); }); });
})();
}catch(e){console.error('#ist-vs-wc-img-js',e);}

/* #ist-vs-mslide-js */
try{
/* CHANGE #ct-mslide: chấm vị trí cho slide mobile Quy trình + Cần lưu ý (user 09/12) */
(function(){
  ['section[aria-labelledby="h.msmyd6mb8rgy"] ol.ist-vs-steps','section[aria-labelledby="h.joprc7tynkf5"] ul.ist-vs-checks'].forEach(function(q){
    var tr=document.querySelector(q); if(!tr) return;
    var it=tr.children, nav=document.createElement('div'); nav.className='ist-vs-mdots';
    [].forEach.call(it,function(li,k){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Tới mục '+(k+1));
      b.onclick=function(){ tr.scrollTo({left:li.offsetLeft-tr.offsetLeft-2}); }; nav.appendChild(b); });
    tr.parentNode.insertBefore(nav,tr.nextSibling);
    var ds=nav.children, set=function(){ var w=it[0].offsetWidth||1, max=tr.scrollWidth-tr.clientWidth,
      k=tr.scrollLeft>=max-2?it.length-1:Math.round(tr.scrollLeft/(w+12));
      [].forEach.call(ds,function(d,j){ d.classList.toggle('is-on',j===k); if(j===k) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); }); };
    tr.addEventListener('scroll',function(){ requestAnimationFrame(set); },{passive:true}); set();
  });
})();
}catch(e){console.error('#ist-vs-mslide-js',e);}

/* #ist-specnav-row-js */
try{
/* CHANGE #ct-specnav-row: tab được chọn trượt vào giữa hàng (user 09/12) */
(function(){
  var nav=document.querySelector('section[aria-labelledby="h.mifys9n1i34u"] ol.ist-vs-specnav'); if(!nav) return;
  nav.addEventListener('click',function(e){ var a=e.target.closest('a'); if(!a||nav.scrollWidth<=nav.clientWidth) return;
    var li=a.parentNode; nav.scrollTo({left:li.offsetLeft-nav.offsetLeft-(nav.clientWidth-li.offsetWidth)/2, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }, true);  // capture: script tab chặn lan sự kiện
})();
}catch(e){console.error('#ist-specnav-row-js',e);}

/* #ist-vs-steps-run-js */
try{
/* CHANGE #ct-steps-run: chạy hiệu ứng quy trình khi cuộn tới (user 09/12) */
(function(){
  var ol=document.querySelector('section[aria-labelledby="h.msmyd6mb8rgy"] ol.ist-vs-steps');
  if(!ol||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var li=ol.children, wide=function(){ return innerWidth>=768; };
  [].forEach.call(li,function(x,k){ x.style.setProperty('--d', (wide()? k*0.8 : k*0.35)+'s'); });  /* desktop: khớp lúc đường chạy chạm vòng số */
  ol.classList.add('is-run-ready');
  var io=new IntersectionObserver(function(en){ if(en[0].isIntersecting){ io.disconnect(); requestAnimationFrame(function(){ ol.classList.add('is-run'); }); } },{threshold:0.45});
  io.observe(ol);
})();
}catch(e){console.error('#ist-vs-steps-run-js',e);}

/* #ist-vs-sl-js */
try{
/* CHANGE #ct-types-slider: nút ‹ › cho slider ảnh 6 loại catalogue (user 08/12) */
(function(){
  [].forEach.call(document.querySelectorAll('.ist-vs-sl'),function(sl){
    var tr=sl.querySelector('.ist-vs-sl-track'), bs=sl.querySelectorAll('.ist-vs-sl-btn');
    function step(){ var f=tr.querySelector('figure'); return f ? f.getBoundingClientRect().width+parseFloat(getComputedStyle(tr).columnGap||16) : tr.clientWidth; }
    function upd(){ bs[0].disabled=tr.scrollLeft<=2; bs[1].disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-2; }
    [].forEach.call(bs,function(b){ b.addEventListener('click',function(){ tr.scrollBy({left:step()*(+b.getAttribute('data-dir'))}); }); });
    tr.addEventListener('scroll',upd,{passive:true});
    if('ResizeObserver' in window) new ResizeObserver(upd).observe(tr);  /* tab ẩn → hiện: tính lại nút */
    window.addEventListener('resize',upd); upd();
  });
})();
}catch(e){console.error('#ist-vs-sl-js',e);}

/* #ist-vs-sl-count-js */
try{
/* CHANGE #ct-sl-count: số đếm "x / n" giữa nút slide — như bản In Catalogue, đếm mọi thẻ con (Mẫu/Lưu ý là li, không phải figure) (user 11/12 "slide chưa có số") */
(function(){
  [].forEach.call(document.querySelectorAll('.ist-vs-sl'),function(sl){
    var tr=sl.querySelector('.ist-vs-sl-track'), out=sl.querySelector('.ist-vs-sl-n'); if(!tr||!out) return;
    var it=tr.children, n=it.length;
    function upd(){ if(!tr.clientWidth||!n) return;
      var step=it[0].getBoundingClientRect().width+(parseFloat(getComputedStyle(tr).columnGap)||0), max=tr.scrollWidth-tr.clientWidth;
      var rows=[].filter.call(it,function(x){ return x.offsetLeft===it[0].offsetLeft; }).length||1;  /* Mẫu mobile 2 thẻ chồng/cột → đếm theo thẻ */
      var k=tr.scrollLeft>=max-2 ? n : Math.max(1,Math.min(n,Math.round((tr.scrollLeft+tr.clientWidth)/step)*rows));
      var t=k+' / '+n; if(out.textContent!==t) out.textContent=t; }
    tr.addEventListener('scroll',function(){ requestAnimationFrame(upd); },{passive:true});
    if('ResizeObserver' in window) new ResizeObserver(upd).observe(tr);
    window.addEventListener('resize',upd); upd();
  });
})();
}catch(e){console.error('#ist-vs-sl-count-js',e);}

/* #ist-vs-msize-js */
try{
/* CHANGE #ct-msize: chấm vị trí cho slide 4 khổ giấy trên mobile (user 09/12) */
(function(){
  var tr=document.querySelector('#kich-thuoc-in-catalogue ul.ist-vs-sizes'); if(!tr) return;
  var it=tr.children, nav=document.createElement('div'); nav.className='ist-vs-mdots';
  [].forEach.call(it,function(li,k){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Tới khổ '+(k+1));
    b.onclick=function(){ tr.scrollTo({left:li.offsetLeft-tr.offsetLeft-2}); }; nav.appendChild(b); });
  tr.parentNode.insertBefore(nav,tr.nextSibling);
  var ds=nav.children, set=function(){ var w=it[0].offsetWidth||1, max=tr.scrollWidth-tr.clientWidth,
    k=tr.scrollLeft>=max-2?it.length-1:Math.round(tr.scrollLeft/(w+12));
    [].forEach.call(ds,function(d,j){ d.classList.toggle('is-on',j===k); if(j===k) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); }); };
  tr.addEventListener('scroll',function(){ requestAnimationFrame(set); },{passive:true}); set();
})();
}catch(e){console.error('#ist-vs-msize-js',e);}

/* #ist-vs-pmslide-js */
try{
/* CHANGE #ct-paper-mslide: chấm vị trí cho slide 4 thẻ giấy trên mobile (user 09/12) */
(function(){
  var tr=document.querySelector('#chat-lieu-giay-in-catalogue ul.ist-vs-papers'); if(!tr) return;
  var it=tr.children, nav=document.createElement('div'); nav.className='ist-vs-mdots';
  [].forEach.call(it,function(li,k){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Tới loại giấy '+(k+1));
    b.onclick=function(){ tr.scrollTo({left:li.offsetLeft-tr.offsetLeft-2}); }; nav.appendChild(b); });
  tr.parentNode.insertBefore(nav,tr.nextSibling);
  var ds=nav.children, set=function(){ var w=it[0].offsetWidth||1, max=tr.scrollWidth-tr.clientWidth,
    k=tr.scrollLeft>=max-2?it.length-1:Math.round(tr.scrollLeft/(w+12));
    [].forEach.call(ds,function(d,j){ d.classList.toggle('is-on',j===k); if(j===k) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); }); };
  tr.addEventListener('scroll',function(){ requestAnimationFrame(set); },{passive:true}); set();
})();
}catch(e){console.error('#ist-vs-pmslide-js',e);}

/* #ist-vs-cnmslide-js */
try{
/* CHANGE #ct-cnin-mslide: chấm vị trí cho slide 2 thẻ công nghệ in trên mobile (user 09/12) */
(function(){
  var tr=document.querySelector('#cong-nghe-in ul.ist-vs-vs'); if(!tr) return;
  var it=tr.children, nav=document.createElement('div'); nav.className='ist-vs-mdots';
  [].forEach.call(it,function(li,k){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Tới công nghệ in '+(k+1));
    b.onclick=function(){ tr.scrollTo({left:li.offsetLeft-tr.offsetLeft-2}); }; nav.appendChild(b); });
  tr.parentNode.insertBefore(nav,tr.nextSibling);
  var ds=nav.children, set=function(){ var w=it[0].offsetWidth||1, max=tr.scrollWidth-tr.clientWidth,
    k=tr.scrollLeft>=max-2?it.length-1:Math.round(tr.scrollLeft/(w+12));
    [].forEach.call(ds,function(d,j){ d.classList.toggle('is-on',j===k); if(j===k) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); }); };
  tr.addEventListener('scroll',function(){ requestAnimationFrame(set); },{passive:true}); set();
})();
}catch(e){console.error('#ist-vs-cnmslide-js',e);}


/* #ist-a5-mbind-js */
try{
/* CHANGE #a5-mbind: chấm vị trí cho slide 4 kiểu đóng gáy trên mobile, như #ist-vs-msize-js (user 11/12 "phần đóng gáy ở mobile hiển thị dạng slide") */
(function(){
  var tr=document.querySelector('#a5-dong-gay ul.ist-a5-binds'); if(!tr) return;
  var it=tr.children, nav=document.createElement('div'); nav.className='ist-vs-mdots';
  [].forEach.call(it,function(li,k){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Tới kiểu đóng gáy '+(k+1));
    b.onclick=function(){ tr.scrollTo({left:li.offsetLeft-tr.offsetLeft-2}); }; nav.appendChild(b); });
  tr.parentNode.insertBefore(nav,tr.nextSibling);
  var ds=nav.children, set=function(){ var w=it[0].offsetWidth||1, max=tr.scrollWidth-tr.clientWidth,
    k=tr.scrollLeft>=max-2?it.length-1:Math.round(tr.scrollLeft/(w+12));
    [].forEach.call(ds,function(d,j){ d.classList.toggle('is-on',j===k); if(j===k) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); }); };
  tr.addEventListener('scroll',function(){ requestAnimationFrame(set); },{passive:true}); set();
})();
}catch(e){console.error('#ist-a5-mbind-js',e);}

/* #ist-a5-mnav-js */
try{
/* CHANGE #a5-mnav: mobile — nút ‹ › (đúng nút .ist-vs-sl-btn) hai bên chấm cho các slide trong Quy cách (user 11/12 "ở mobile, quy cách, các slide đều có nút bấm")
   + slide Cần lưu ý + Quy trình (user 11/12 "nút slide chưa có mũi tên 2 bên", 2 lần) */
(function(){
  var svg=function(d){ return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
  [].forEach.call(document.querySelectorAll('section[aria-labelledby="h.mifys9n1i34u"] .ist-vs-mdots, section[aria-labelledby="h.joprc7tynkf5"] .ist-vs-mdots, section[aria-labelledby="h.msmyd6mb8rgy"] .ist-vs-mdots'),function(dots){
    var tr=dots.previousElementSibling; if(!tr) return;
    var nav=document.createElement('div'); nav.className='ist-vs-sl-nav ist-a5-mnav';
    dots.parentNode.insertBefore(nav,dots);
    function mk(dir,lab,d){ var b=document.createElement('button'); b.type='button'; b.className='ist-vs-sl-btn'; b.setAttribute('aria-label',lab); b.innerHTML=svg(d);
      b.addEventListener('click',function(){ var f=tr.children[0], w=f ? f.getBoundingClientRect().width+parseFloat(getComputedStyle(tr).columnGap||12) : tr.clientWidth; tr.scrollBy({left:w*dir}); });
      return b; }
    var pv=mk(-1,'Thẻ trước','M15 6l-6 6 6 6'), nx=mk(1,'Thẻ sau','M9 6l6 6-6 6');
    nav.appendChild(pv); nav.appendChild(dots); nav.appendChild(nx);
    function upd(){ pv.disabled=tr.scrollLeft<=2; nx.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-2; }
    tr.addEventListener('scroll',upd,{passive:true});
    if('ResizeObserver' in window) new ResizeObserver(function(){ upd(); tr.dispatchEvent(new Event('scroll')); }).observe(tr);  /* tab ẩn → hiện: tính lại nút + chấm (chấm tính lúc tab ẩn ra ô cuối) */
    upd();
  });
})();
}catch(e){console.error('#ist-a5-mnav-js',e);}
