/* ABOUT: 캐릭터 영상 자동재생 보조
   사파리는 상황(저전력 모드, 화면 밖에서 시작 등)에 따라 자동재생을 멈추고 재생 버튼을 띄움
   → 직접 play() 를 다시 부르고, 막히면 사용자가 화면을 처음 건드리는 순간 재생 */
(function () {
  var video = document.querySelector('.nce video');
  if (!video) return;

  function tryPlay() {
    if (!video.paused) return;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }

  video.muted = true;  // 사파리는 속성뿐 아니라 실제 값이 muted 여야 자동재생 허용
  tryPlay();
  video.addEventListener('canplay', tryPlay);
  // 화면 밖에서 들어오는 애니메이션이 끝난 뒤 한 번 더
  document.querySelector('.nce').addEventListener('animationend', tryPlay);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tryPlay(); });

  ['pointerdown', 'touchstart', 'scroll', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, tryPlay, { once: true, passive: true });
  });
})();
