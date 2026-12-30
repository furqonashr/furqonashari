(function(){'use strict';
var root=document.documentElement,toggle=document.querySelector('.theme-toggle'),key='furqon-color-mode';
if(!toggle)return;
var label=toggle.querySelector('.theme-label'),thumb=toggle.querySelector('.theme-thumb');
function setMode(mode,persist){
 var light=mode==='light';mode=light?'light':'dark';root.dataset.theme=mode;
 toggle.setAttribute('aria-checked',String(light));toggle.title=light?'Switch to dark mode':'Switch to light mode';
 label.textContent=light?'Light mode':'Dark mode';thumb.textContent=light?'☀':'☾';
 var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=light?'#f5f1e8':'#101e1b';
 if(persist){try{localStorage.setItem(key,mode)}catch(e){}}
}
setMode(root.dataset.theme,false);
toggle.addEventListener('click',function(){
 setMode(root.dataset.theme==='light'?'dark':'light',true);
 try{var url=new URL(location.href);url.searchParams.delete('theme');history.replaceState(null,'',url.pathname+url.search+url.hash)}catch(e){}
});
window.addEventListener('storage',function(e){if(e.key===key)setMode(e.newValue,false)});
})();