/* 상세 페이지 영상: 화면에 보일 때만 불러와서 자동재생, 벗어나면 멈춤 (가볍게)
   data-sequence 칸은 안의 영상들을 순서대로 이어서 재생 (마지막 다음엔 처음으로) */
(function () {
  function load(v) {
    if (v.dataset.src && !v.src) { v.src = v.dataset.src; }
  }

  function play(v) {
    load(v);
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  // 각 칸에서 지금 재생할 영상
  function activeVideo(box) {
    return box.querySelector('video.is-active') || box.querySelector('video');
  }

  // 이어서 재생하는 칸 준비
  document.querySelectorAll('.gallery-video[data-sequence]').forEach(function (box) {
    var list = Array.prototype.slice.call(box.querySelectorAll('video'));
    list[0].classList.add('is-active');

    list.forEach(function (v, i) {
      var next = list[(i + 1) % list.length];
      // 지금 영상이 재생되기 시작하면 다음 영상을 미리 받아둠 (넘어갈 때 끊김 없게)
      v.addEventListener('playing', function () { load(next); next.preload = 'auto'; });
      v.addEventListener('ended', function () {
        next.currentTime = 0;
        play(next);
        next.classList.add('is-active');
        v.classList.remove('is-active');
        v.pause();
      });
    });
  });

  var boxes = document.querySelectorAll('.gallery-video');

  if (!('IntersectionObserver' in window)) {
    boxes.forEach(function (box) { play(activeVideo(box)); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) play(activeVideo(e.target));
      else e.target.querySelectorAll('video').forEach(function (v) { v.pause(); });
    });
  }, { rootMargin: '200px 0px' });

  boxes.forEach(function (box) { io.observe(box); });
})();
