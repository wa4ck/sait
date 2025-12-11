/* slider.js - Slider object */
function Slider(selector){
  this.el = typeof selector === 'string' ? document.querySelector(selector) : selector;
  if(!this.el) return;
  this.slidesEl = this.el.querySelector('.slides');
  this.slides = Array.from(this.el.querySelectorAll('.slide'));
  this.index = 0;
  this.leftBtn = this.el.querySelector('.nav-left');
  this.rightBtn = this.el.querySelector('.nav-right');
  this.init();
}

Slider.prototype.init = function(){
  this.show();
  this.bind();
}

Slider.prototype.show = function(){
  var slideW = this.slides[0].getBoundingClientRect().width;
  var gap = 0;
  try{ gap = parseFloat(getComputedStyle(this.slidesEl).gap) || 18; }catch(e){ gap = 18; }
  var containerW = this.el.getBoundingClientRect().width;
  // center active slide: offset so that active slide is centered in container
  var x = -(slideW + gap) * this.index + (containerW - slideW) / 2;
  this.slidesEl.style.transform = 'translateX(' + x + 'px)';
}

Slider.prototype.next = function(){
  this.index = (this.index + 1) % this.slides.length;
  this.show();
}

Slider.prototype.prev = function(){
  this.index = (this.index - 1 + this.slides.length) % this.slides.length;
  this.show();
}

Slider.prototype.bind = function(){
  var self = this;
  if(this.leftBtn) this.leftBtn.addEventListener('click', function(){ self.prev(); });
  if(this.rightBtn) this.rightBtn.addEventListener('click', function(){ self.next(); });

  this.el.addEventListener('wheel', function(e){
    if(Math.abs(e.deltaY) > Math.abs(e.deltaX)){
      if(e.deltaY > 0) self.next(); else self.prev();
      e.preventDefault();
    }
  }, {passive:false});

  window.addEventListener('keydown', function(e){
    if(e.key === 'ArrowLeft') self.prev();
    if(e.key === 'ArrowRight') self.next();
  });
  // clicking on a slide link should navigate; clicking the slide (not link) will also follow link
  this.slides.forEach(function(sl){
    sl.addEventListener('click', function(e){
      var link = sl.querySelector('a.slide-link');
      if(link && e.target !== link && !link.contains(e.target)){
        // follow the link
        window.location.href = link.getAttribute('href');
      }
    });
  });
}

// expose globally
window.Slider = Slider;
