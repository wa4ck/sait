/* main.js - site-wide logic */
document.addEventListener('DOMContentLoaded', function(){
  // init slider if present
  if(window.Slider){
    var s = document.getElementById('slider');
    if(s) new Slider('#slider');
  }

  // excuse generator
  var excuses = [
    'Так и должно быть — это фирменный стиль.',
    'Проблема в дороге (или в космосе).',
    'Он просто переживает техосмотр.',
    'Это не дефект, это ремикс инженера.'
  ];
  var genBtn = document.getElementById('gen-excuse');
  var excuseEl = document.getElementById('excuse');
  if(genBtn && excuseEl){
    genBtn.addEventListener('click', function(){
      var t = excuses[Math.floor(Math.random()*excuses.length)];
      excuseEl.textContent = t;
    });
  }

  // easter egg: завести звук через WebAudio
  var easter = document.getElementById('easter');
  if(easter){
    easter.addEventListener('click', function(){
      try{
        var ctx = new (window.AudioContext || window.webkitAudioContext)();
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.value = 80;
        o.connect(g); g.connect(ctx.destination);
        g.gain.value = 0.2;
        o.start();
        setTimeout(function(){ o.frequency.setValueAtTime(300, ctx.currentTime + 0.2); }, 100);
        setTimeout(function(){ o.stop(); ctx.close(); }, 900);
      }catch(e){ console.log('Audio failed', e); }
    });
  }
});
