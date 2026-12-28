// Switches between the two videos on a project page.
// Without JavaScript both videos are simply shown one after the other.
(function () {
  var player = document.querySelector('.player');
  if (!player) return;
  var tabs = player.querySelector('.player-tabs');
  var buttons = tabs.querySelectorAll('button');

  function show(id) {
    player.querySelectorAll('.video').forEach(function (fig) {
      fig.hidden = fig.id !== id;
      if (fig.hidden) fig.querySelector('video').pause();
    });
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.video === id));
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { show(b.dataset.video); });
  });
  tabs.hidden = false;
  show(location.hash === '#tour' ? 'tour' : 'overview');
})();
