// Interactive panic-hype cycle diagram
(function () {
  var stages = {
    1: {
      title: '1. A new AI tool arrives',
      cls: 'real',
      html: '<p>A company comes out with a new chatbot, image generator, or feature. At this point it is just a tool. It can do some things well and other things badly, and most people do not really know yet what it can do.</p>'
    },
    2: {
      title: '2. Hype: "This changes everything"',
      cls: 'hype',
      html: '<p>Companies promote the tool as revolutionary, and people are amazed by what it can do, especially when the responses sound human. Weatherby says it is very hard for people to resist construing language as intelligence, so it is easy to mistake a convincing answer for understanding.</p>'
    },
    3: {
      title: '3. Panic: "This will ruin everything"',
      cls: 'doom',
      html: '<p>Then the conversation changes to what could go wrong: people losing their jobs, essays being dead, or machines taking over. A lot of this comes from science fiction. Predictions start getting treated like facts.</p>'
    },
    4: {
      title: '4. The cycle resets',
      cls: 'hype',
      html: '<p>Then the next tool comes out and it starts all over again. What gets lost each time are the questions we should be asking: what is the technology <em>actually doing right now</em>, who is affected, and who is responsible? I think the way out is to focus on what is really happening instead of the predictions.</p>'
    }
  };

  var detail = document.getElementById('stage-detail');
  var nodes = document.querySelectorAll('.stage');
  if (!detail || !nodes.length) return;

  function show(n) {
    var s = stages[n];
    nodes.forEach(function (el) {
      var on = el.getAttribute('data-stage') === String(n);
      el.classList.toggle('active', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    detail.innerHTML = '<h3>' + s.title + '</h3>' + s.html;
  }

  nodes.forEach(function (el) {
    var n = el.getAttribute('data-stage');
    el.addEventListener('click', function () { show(n); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(n); }
    });
  });
  show(1);
})();
