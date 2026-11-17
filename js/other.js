/* OTHER 페이지: 모니터 속 사이트 영상 넘기기 */
(function () {
  // 영상 목록 (assets/other/2025/)
  var videos = [
    'assets/other/2025/other_01.mp4',
    'assets/other/2025/other_02.mp4',
    'assets/other/2025/other_03.mp4',
    'assets/other/2025/other_04.mp4',
    'assets/other/2025/other_05.mp4',
    'assets/other/2025/other_06.mp4',
    'assets/other/2025/other_07.mp4'
  ];

  // 영상마다 첫 장면 이미지 (영상 받는 동안 먼저 보여줌)
  var posters = videos.map(function (v) { return v.replace('.mp4', '_poster.webp'); });

  var video = document.getElementById('siteVideo');
  var placeholder = document.getElementById('screenPlaceholder');
  var dotsWrap = document.getElementById('dots');
  var current = 0;

  // 동그라미 만들기
  var dots = videos.map(function (_, i) {
    var dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', (i + 1) + '번 영상');
    dot.addEventListener('click', function () { show(i); });
    dotsWrap.appendChild(dot);
    return dot;
  });

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function show(i) {
    current = (i + videos.length) % videos.length;

    dots.forEach(function (dot, j) {
      dot.classList.toggle('is-active', j === current);
      dot.setAttribute('aria-selected', j === current);
    });

    placeholder.hidden = true;

    video.poster = posters[current];
    video.src = videos[current];
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }

  // 영상 파일을 못 불러오면 번호 표시
  video.addEventListener('error', function () {
    placeholder.textContent = pad(current + 1) + ' / ' + pad(videos.length);
    placeholder.hidden = false;
  });

  document.getElementById('prevBtn').addEventListener('click', function () { show(current - 1); });
  document.getElementById('nextBtn').addEventListener('click', function () { show(current + 1); });

  // 키보드 ← → 로도 넘기기
  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  show(0);
})();
