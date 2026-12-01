(function(){
  'use strict';

  try{
    var _q = new URLSearchParams(location.search);
    if(_q.get('dev') === '1') return;
  }catch(_){}

  try{
    var _h = location.hostname;
    if(_h === 'localhost' || _h === '127.0.0.1' || _h === '' || _h.endsWith('.local')) return;
  }catch(_){}

  try{
    var _ua = (navigator.userAgent || '').toLowerCase();
    var _botPattern = /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandex|sogou|exabot|facebot|facebookexternalhit|twitterbot|linkedinbot|whatsapp|telegrambot|zalobot|coccocbot|applebot|petalbot|semrushbot|ahrefsbot|mj12bot|dotbot|lighthouse|chrome-lighthouse|pagespeed|gtmetrix|headlesschrome/i;
    if(_botPattern.test(_ua)) return;
  }catch(_){}

  function blockKey(e){
    var k = e.key || '';
    var K = k.toUpperCase();

    if(k === 'F12'){ e.preventDefault(); e.stopPropagation(); return false; }

    if(e.ctrlKey && !e.shiftKey && !e.altKey && (K==='U'||K==='S'||K==='P')){
      e.preventDefault(); e.stopPropagation(); return false;
    }

    if(e.ctrlKey && e.shiftKey && (K==='I'||K==='J'||K==='C'||K==='K')){
      e.preventDefault(); e.stopPropagation(); return false;
    }

    if(e.metaKey && e.altKey && (K==='I'||K==='J'||K==='C')){
      e.preventDefault(); e.stopPropagation(); return false;
    }
    if(e.metaKey && (K==='U'||K==='S')){
      e.preventDefault(); e.stopPropagation(); return false;
    }
  }
  window.addEventListener('keydown', blockKey, true);

  window.addEventListener('contextmenu', function(e){
    e.preventDefault(); e.stopPropagation(); return false;
  }, true);

  ['dragstart','selectstart'].forEach(function(evt){
    document.addEventListener(evt, function(e){
      var t = e.target && e.target.tagName;

      if(t === 'INPUT' || t === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;
      e.preventDefault();
    }, false);
  });

  function _trap(){ (function(){}).constructor('debugger')(); }
  setInterval(_trap, 1500);

  try{
    var _noop = function(){};
    ['log','info','warn','error','debug','table','dir','trace','group','groupEnd'].forEach(function(m){
      try{ console[m] = _noop; }catch(_){}
    });
  }catch(_){}

  try{
    var _st = document.createElement('style');
    _st.textContent = 'body{-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}'+
      'input,textarea,[contenteditable="true"]{-webkit-user-select:text;-moz-user-select:text;-ms-user-select:text;user-select:text}'+
      'img{-webkit-user-drag:none;-khtml-user-drag:none;-moz-user-drag:none;-o-user-drag:none;user-drag:none;pointer-events:auto}';
    document.head.appendChild(_st);
  }catch(_){}
})();
