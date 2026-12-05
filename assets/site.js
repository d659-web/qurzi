(function(){var d=document.documentElement;try{var t=localStorage.getItem('qz_theme');if(t)d.dataset.theme=t}catch(e){}
var b=document.getElementById('theme');if(b)b.onclick=function(){var dk=d.dataset.theme?d.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;d.dataset.theme=dk?'light':'dark';try{localStorage.setItem('qz_theme',d.dataset.theme)}catch(e){}}})();
