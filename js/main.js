// Mobile navigation toggle
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();

// Video embed: paste ONE YouTube link in the data-video-url attribute of #video-embed
(function () {
  var holder = document.getElementById('video-embed');
  if (!holder) return;
  var url = (holder.getAttribute('data-video-url') || '').trim();
  var m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  var fallback = document.getElementById('video-fallback');
  if (m) {
    var frame = document.createElement('div');
    frame.className = 'video-frame';
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + m[1];
    iframe.title = holder.getAttribute('data-video-title') || 'Embedded video';
    iframe.setAttribute('allow', 'accelerometer; encrypted-media; picture-in-picture; fullscreen');
    iframe.setAttribute('allowfullscreen', '');
    iframe.loading = 'lazy';
    frame.appendChild(iframe);
    holder.appendChild(frame);
    if (fallback) fallback.hidden = true;
  }
})();

// Audio: your own recording if present, plus a built-in "read aloud" button
(function () {
  var audio = document.getElementById('narration');
  var missing = document.getElementById('audio-missing');
  if (audio) {
    audio.addEventListener('error', function () {
      audio.hidden = true;
      if (missing) missing.hidden = false;
    }, true);
    var src = audio.querySelector('source');
    if (src) src.addEventListener('error', function () {
      audio.hidden = true;
      if (missing) missing.hidden = false;
    });
  }

  var speakBtn = document.getElementById('speak-btn');
  var target = document.getElementById('speak-text');
  if (!speakBtn || !target) return;
  if (!('speechSynthesis' in window)) {
    speakBtn.hidden = true;
    return;
  }
  var speaking = false;
  speakBtn.addEventListener('click', function () {
    if (speaking) {
      window.speechSynthesis.cancel();
      speaking = false;
      speakBtn.textContent = '▶ Listen to this section';
      return;
    }
    var u = new SpeechSynthesisUtterance(target.innerText);
    u.rate = 0.97;
    u.onend = u.onerror = function () {
      speaking = false;
      speakBtn.textContent = '▶ Listen to this section';
    };
    speaking = true;
    speakBtn.textContent = '■ Stop';
    window.speechSynthesis.speak(u);
  });
  window.addEventListener('pagehide', function () { window.speechSynthesis.cancel(); });
})();
