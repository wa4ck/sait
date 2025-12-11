/* game.js - simple tomato-throwing game */
(function(){
  var canvas = document.getElementById('gameCanvas');
  if(!canvas) return;
  var ctx = canvas.getContext('2d');
  // make canvas responsive to CSS size
  function resize(){
    var rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(600, Math.floor(rect.width));
    canvas.height = Math.max(320, Math.floor(rect.height || 450));
  }
  resize();
  window.addEventListener('resize', resize);

  var w = function(){ return canvas.width; };
  var h = function(){ return canvas.height; };
  var engineers = [];
  var tomatoes = [];
  var score = 0, thrown = 0;
  var roles = ['Инженер','Дизайнер','Технолог','Менеджер','Тестировщик','Электрик','Инженер по качеству'];

  function reset(){
    engineers = [];
    tomatoes = [];
    score = 0; thrown = 0;
    var sc = document.getElementById('score'); if(sc) sc.textContent = score;
    var th = document.getElementById('thrown'); if(th) th.textContent = thrown;
  }

  function spawnEngineer(){
    var size = 36 + Math.random()*24;
    var ex = Math.random()*(canvas.width - size - 80) + 40;
    var role = roles[Math.floor(Math.random()*roles.length)];
    engineers.push({x: ex, y: -size-20, w:size, h:size*2, speed:0.6+Math.random()*1.2, role: role});
  }

  canvas.addEventListener('click', function(e){
    var rect = canvas.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    // create tomato from bottom center towards click
    var startX = canvas.width/2;
    var startY = canvas.height - 20;
    var vx = (x - startX) / 30;
    var vy = (y - startY) / 30;
    tomatoes.push({x:startX,y:startY,vx:vx,vy:vy,r:9});
    thrown++; var th = document.getElementById('thrown'); if(th) th.textContent = thrown;
  });

  function update(){
    // spawn randomly
    if(Math.random() < 0.02) spawnEngineer();
    // update engineers
    for(var i=engineers.length-1;i>=0;i--){
      var e = engineers[i]; e.y += e.speed;
      if(e.y > canvas.height + 50) engineers.splice(i,1);
    }
    // update tomatoes
    for(var i=tomatoes.length-1;i>=0;i--){
      var t = tomatoes[i]; t.x += t.vx; t.y += t.vy;
      t.vy += 0.25; // gravity
      if(t.y > canvas.height+60) tomatoes.splice(i,1);
      else{
        // collision using bounding box of silhouette
        for(var j=engineers.length-1;j>=0;j--){
          var en = engineers[j];
          var bx = en.x, by = en.y, bw = en.w, bh = en.h;
          if(t.x > bx && t.x < bx + bw && t.y > by && t.y < by + bh){
            // hit
            engineers.splice(j,1);
            tomatoes.splice(i,1);
            score++; var sc = document.getElementById('score'); if(sc) sc.textContent = score;
            break;
          }
        }
      }
    }
  }

  function drawSilhouette(en){
    // draw simple human silhouette: head (circle), body (rect+arms)
    var cx = en.x + en.w/2;
    var headR = en.w * 0.22;
    var bodyTop = en.y + headR*2 + 4;
    
    // determine text color based on theme
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var textColor = isDark ? '#e6e6e6' : '#333';
    var shadowColor = isDark ? '#1a1a1a' : '#222';

    // shadow under feet
    ctx.fillStyle = isDark ? 'rgba(230,230,230,0.12)' : 'rgba(16,24,40,0.06)';
    ctx.beginPath(); ctx.ellipse(cx, en.y + en.h - 6, en.w*0.5, 8, 0, 0, Math.PI*2); ctx.fill();

    // head
    ctx.fillStyle = shadowColor;
    ctx.beginPath(); ctx.arc(cx, en.y + headR, headR, 0, Math.PI*2); ctx.fill();

    // body
    ctx.fillStyle = isDark ? '#b0b0b0' : '#2b2b2b';
    ctx.fillRect(cx - en.w*0.18, bodyTop, en.w*0.36, en.h*0.55);

    // legs
    ctx.strokeStyle = isDark ? '#b0b0b0' : '#2b2b2b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - en.w*0.08, bodyTop + en.h*0.55); ctx.lineTo(cx - en.w*0.18, en.y + en.h); ctx.moveTo(cx + en.w*0.08, bodyTop + en.h*0.55); ctx.lineTo(cx + en.w*0.18, en.y + en.h); ctx.stroke();

    // arms
    ctx.beginPath(); ctx.moveTo(cx - en.w*0.18, bodyTop + 10); ctx.lineTo(cx - en.w*0.4, bodyTop + en.h*0.2); ctx.moveTo(cx + en.w*0.18, bodyTop + 10); ctx.lineTo(cx + en.w*0.4, bodyTop + en.h*0.2); ctx.stroke();

    // role label
    ctx.fillStyle = textColor; ctx.font = Math.max(12, Math.floor(en.w*0.22)) + 'px Poppins, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(en.role, cx, en.y - 6);
  }

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // ground
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.fillStyle = isDark ? '#5a4f48' : '#e6e0d7'; ctx.fillRect(0,canvas.height-36,canvas.width,36);
    // draw engineers as silhouettes
    for(var i=0;i<engineers.length;i++){
      drawSilhouette(engineers[i]);
    }
    // tomatoes
    for(var i=0;i<tomatoes.length;i++){
      var t = tomatoes[i];
      ctx.beginPath(); ctx.fillStyle = '#c0392b'; ctx.arc(t.x,t.y,t.r,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = '#8b1a1a'; ctx.fillRect(t.x-1,t.y-10,2,4);
    }
    // HUD hints drawn on canvas corner
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.65)' : 'rgba(0,0,0,0.45)'; 
    ctx.font = '12px Poppins, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Клик — бросить помидор. Попаданий: ' + score, 12, 18);
  }

  function loop(){ update(); draw(); requestAnimationFrame(loop); }

  // restart
  var restartBtn = document.getElementById('restart');
  if(restartBtn) restartBtn.addEventListener('click', function(){ reset(); });

  reset(); loop();
})();
