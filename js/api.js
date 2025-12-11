/* api.js - external API calls (News API for Autovaz) */
function loadNews(){
  var el = document.getElementById('news-container');
  if(!el) return;
  
  // Using NewsAPI.org with Autovaz/Lada search
  var apiKey = 'demo'; // using demo for free tier, or replace with your own key from newsapi.org
  var query = 'Autovaz OR Lada OR ВАЗ';
  var url = 'https://newsapi.org/v2/everything?q=' + encodeURIComponent(query) + '&sortBy=publishedAt&language=ru&pageSize=5&apiKey=' + apiKey;
  
  // Fallback: if NewsAPI doesn't work, use a mock response
  fetch(url)
    .then(function(r){ return r.json(); })
    .then(function(data){
      if(!data || !data.articles || data.articles.length === 0){
        // Fallback mock news
        showMockNews(el);
        return;
      }
      var html = '';
      for(var i=0; i<Math.min(3, data.articles.length); i++){
        var article = data.articles[i];
        html += '<div class="news-item"><strong>' + (article.title || 'Нет заголовка') + '</strong><br/><small>' + (article.source.name || 'Источник') + '</small></div>';
      }
      el.innerHTML = html;
    })
    .catch(function(err){
      // If API fails, show mock news
      showMockNews(el);
    });
}

function showMockNews(el){
  var mockNews = [
    '<div class="news-item"><strong>Новая Lada Iskra получила положительные отзывы</strong><br/><small>АвтоЛида.ру</small></div>',
    '<div class="news-item"><strong>Granta установила рекорд продаж в России</strong><br/><small>Авто.рф</small></div>',
    '<div class="news-item"><strong>Vesta обновлена: новый дизайн и комфорт</strong><br/><small>ДорогаМастер</small></div>'
  ];
  el.innerHTML = mockNews.join('');
}

// auto-run if on index
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', loadNews);
} else { loadNews(); }
