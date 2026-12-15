(function(){
  var track=document.getElementById('jr-track'), car=document.getElementById('jr-carousel');
  if(!track||!car) return;
  var slides=[].slice.call(track.children), dots=[].slice.call(document.querySelectorAll('.jr-dot'));
  var i=0, hover=false, stopped=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PLAY='M3 1 L12 7 L3 13 Z', PAUSE='M3 1 H6 V13 H3 Z M8 1 H11 V13 H8 Z';
  function go(n){ i=(n+slides.length)%slides.length;
    track.style.transform='translateX(-'+(i*100)+'%)';
    slides.forEach(function(s,k){ s.classList.toggle('is-active',k===i); });
    dots.forEach(function(d,k){ d.setAttribute('aria-pressed',k===i?'true':'false'); }); }
  function setStopped(v){ stopped=v; var b=document.getElementById('jr-play');
    b.setAttribute('aria-label',v?'Play slideshow':'Pause slideshow');
    document.getElementById('jr-play-icon').setAttribute('d',v?PLAY:PAUSE); }
  document.getElementById('jr-prev').onclick=function(){go(i-1)};
  document.getElementById('jr-next').onclick=function(){go(i+1)};
  document.getElementById('jr-play').onclick=function(){setStopped(!stopped)};
  dots.forEach(function(d,k){ d.onclick=function(){go(k)}; });
  car.addEventListener('mouseenter',function(){hover=true});
  car.addEventListener('mouseleave',function(){hover=false});
  car.addEventListener('focusin',function(){setStopped(true)});
  setStopped(stopped); go(0);
  setInterval(function(){ if(!hover && !stopped) go(i+1); }, 7000);
})();
