/* 유튜브 썸네일을 누르면 그 자리에 플레이어를 불러와 바로 재생 */
document.querySelectorAll('.yt[data-yt]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var iframe = document.createElement('iframe');
    iframe.className = btn.className;
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + btn.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
    iframe.title = btn.getAttribute('aria-label').replace(' 재생', '');
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    btn.replaceWith(iframe);
    iframe.focus();
  });
});
