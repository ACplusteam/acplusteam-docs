
const $=s=>document.querySelector(s);
// тема — общая с главной (ключ acplus-theme)
const tt=$("#themeToggle"),TKEY="acplus-theme";
const setTheme=(m,save)=>{document.documentElement.dataset.theme=m;if(save){try{localStorage.setItem(TKEY,m)}catch(e){}}const l=m==="light"?"Включить тёмную тему":"Включить светлую тему";tt.setAttribute("aria-label",l);tt.title=l};
setTheme(document.documentElement.dataset.theme||"dark",false);
tt.onclick=()=>setTheme(document.documentElement.dataset.theme==="light"?"dark":"light",true);
matchMedia("(prefers-color-scheme: light)").addEventListener("change",e=>{try{if(localStorage.getItem(TKEY))return}catch(_){}setTheme(e.matches?"light":"dark",false)});


// мягкое фоновое свечение, как на главной (снижено для слабых устройств, пауза в фоне)
(function(){const c=document.getElementById("chromeCanvas"),x=c&&c.getContext("2d");if(!x)return;
const rm=matchMedia("(prefers-reduced-motion: reduce)").matches,low=rm||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4)||innerWidth<=768;
const S=low?.25:.35,FI=low?1000/15:1000/30;let w=0,h=0,t=0,last=0,raf=null;
const rs=()=>{w=c.width=Math.max(1,Math.floor(innerWidth*S));h=c.height=Math.max(1,Math.floor(innerHeight*S))};let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(rs,150)},{passive:true});rs();
const fr=()=>{x.clearRect(0,0,w,h);const L=document.documentElement.dataset.theme==="light",g=x.createRadialGradient(w*(.5+Math.sin(t)*.12),h*.18,0,w*.5,h*.2,Math.max(w,h)*.55);
g.addColorStop(0,L?"rgba(167,139,250,.16)":"rgba(167,139,250,.12)");g.addColorStop(.45,L?"rgba(56,189,248,.08)":"rgba(56,189,248,.04)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,w,h)};
const loop=n=>{if(document.hidden){raf=null;return}if(n-last>=FI){t+=.004*Math.min(last?(n-last)/16.67:1,4);last=n;fr()}raf=requestAnimationFrame(loop)};
fr();if(!rm){raf=requestAnimationFrame(loop);document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}})}})();
