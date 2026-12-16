/* Vídeos dos blocos de condição: só baixam ao se aproximar da tela (mesmo padrão do projeto Broggio) */
(function () {
  var videos = Array.from(document.querySelectorAll('.condition-video'));
  if (!videos.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function loadVideo(video) {
    if (video.dataset.loaded) return;
    video.dataset.loaded = '1';
    Array.from(video.querySelectorAll('source[data-src]')).forEach(function (source) {
      source.src = source.getAttribute('data-src');
      source.removeAttribute('data-src');
    });
    video.load();
    var attempt = video.play();
    if (attempt && attempt.catch) attempt.catch(function () {});
  }

  if (!('IntersectionObserver' in window)) { videos.forEach(loadVideo); return; }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      loadVideo(entry.target);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '200px 0px' });

  videos.forEach(function (video) { observer.observe(video); });
})();
