/* theme.js - Light/Dark theme toggle */
(function(){
  var THEME_KEY = 'lada-theme';
  var LIGHT_THEME = 'light';
  var DARK_THEME = 'dark';

  function getTheme(){
    var saved = localStorage.getItem(THEME_KEY);
    if(saved) return saved;
    // default to light
    return LIGHT_THEME;
  }

  function setTheme(theme){
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
    updateButton();
  }

  function toggleTheme(){
    var current = getTheme();
    var next = current === LIGHT_THEME ? DARK_THEME : LIGHT_THEME;
    setTheme(next);
  }

  function updateButton(){
    var btn = document.getElementById('theme-toggle');
    if(!btn) return;
    var current = getTheme();
    btn.textContent = current === LIGHT_THEME ? '🌙' : '☀️';
  }

  // init theme on page load
  document.addEventListener('DOMContentLoaded', function(){
    var theme = getTheme();
    document.documentElement.setAttribute('data-theme', theme);
    updateButton();

    var btn = document.getElementById('theme-toggle');
    if(btn){
      btn.addEventListener('click', toggleTheme);
    }
  });

  // also init immediately if script runs after DOM ready
  if(document.readyState !== 'loading'){
    var theme = getTheme();
    document.documentElement.setAttribute('data-theme', theme);
    updateButton();
    var btn = document.getElementById('theme-toggle');
    if(btn) btn.addEventListener('click', toggleTheme);
  }
})();
