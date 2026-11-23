/* 오른쪽 아래 캐릭터: 누르면 맨 위로 */
(function () {
  var btn = document.querySelector('.to-top');
  if (!btn) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
})();
