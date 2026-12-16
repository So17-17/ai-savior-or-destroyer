// Five-question quiz. Every answer is grounded in a source used on this site.
(function () {
  var root = document.getElementById('quiz');
  if (!root) return;

  var questions = [
    {
      q: 'Leif Weatherby has a phrase for how people keep swinging between excitement and fear about AI. What is it?',
      options: ['The singularity curve', 'The panic-hype cycle', 'The automation paradox', 'The Turing loop'],
      answer: 1,
      why: 'Weatherby calls this the “panic-hype cycle.” People are amazed by a new tool, and then almost right away the conversation changes to what could go wrong.'
    },
    {
      q: 'Hoes and Gilardi ran three survey experiments with 10,800 participants. What did they find about hearing that AI could be an existential risk?',
      options: [
        'It made people ignore AI’s present-day harms',
        'It made people stop worrying about AI completely',
        'It did not distract people from AI’s immediate harms',
        'It only affected people who work in technology'
      ],
      answer: 2,
      why: 'Their findings did not support the idea that talking about long-term risks distracts people from present harms. In other words, people can be concerned about both.'
    },
    {
      q: 'In the high school math experiment, what happened to students who used a standard ChatGPT-style tool once it was taken away?',
      options: [
        'They did 17% worse than students who never had it',
        'They did exactly the same as everyone else',
        'They did 17% better than students who never had it',
        'They could no longer take tests'
      ],
      answer: 0,
      why: 'Students did better while they had the tool, but once it was taken away they did 17% worse than students who never had it. The tutor version with safeguards mostly reduced that harm.'
    },
    {
      q: 'What do the Stanford researchers say about AI and jobs in their August 2026 update?',
      options: [
        'AI has caused job loss across the whole economy',
        'AI has had no effect on any group of workers',
        'There is no widespread job loss, but young workers in AI-exposed jobs are falling behind',
        'Only older workers have been affected'
      ],
      answer: 2,
      why: 'The authors say they do not see widespread, economy-wide job displacement. They do find that employment for ages 22–25 in highly AI-exposed jobs is about 19% lower than expected, and they call these descriptive patterns, not causal estimates.'
    },
    {
      q: 'According to the paper, why do people sometimes give AI more power than it has?',
      options: [
        'AI systems are secretly conscious',
        'It is very hard for people to resist treating language as intelligence',
        'Everyone has read the technical research',
        'AI companies never advertise their products'
      ],
      answer: 1,
      why: 'Weatherby writes that it is very hard for humans to resist construing language as intelligence. A convincing answer does not mean there is the same understanding behind it.'
    }
  ];

  var i = 0, score = 0, answered = false;

  function render() {
    answered = false;
    var q = questions[i];
    var html = '<div class="quiz-progress" aria-live="polite">Question ' + (i + 1) + ' of ' + questions.length + '</div>' +
      '<h3 id="q-title">' + q.q + '</h3><div class="options" role="group" aria-labelledby="q-title">';
    q.options.forEach(function (o, idx) {
      html += '<button type="button" class="opt" data-i="' + idx + '">' + o + '</button>';
    });
    html += '</div><div class="feedback" id="feedback" hidden aria-live="polite"></div>' +
      '<button type="button" class="btn" id="next" hidden>' + (i === questions.length - 1 ? 'See my score' : 'Next question') + '</button>';
    root.innerHTML = html;

    root.querySelectorAll('.opt').forEach(function (b) {
      b.addEventListener('click', function () { choose(parseInt(b.getAttribute('data-i'), 10)); });
    });
    document.getElementById('next').addEventListener('click', function () {
      i++;
      if (i < questions.length) render(); else finish();
    });
  }

  function choose(idx) {
    if (answered) return;
    answered = true;
    var q = questions[i];
    var correct = idx === q.answer;
    if (correct) score++;
    root.querySelectorAll('.opt').forEach(function (b, n) {
      b.disabled = true;
      if (n === q.answer) b.classList.add('correct');
      else if (n === idx) b.classList.add('wrong');
    });
    var fb = document.getElementById('feedback');
    fb.innerHTML = '<strong>' + (correct ? 'Correct. ' : 'Not quite. ') + '</strong>' + q.why;
    fb.hidden = false;
    document.getElementById('next').hidden = false;
  }

  function finish() {
    var msg = score === 5 ? 'You can tell hype and panic apart from evidence.' :
              score >= 3 ? 'Pretty good. Some of these are worth another look on the pages above.' :
                           'Try it again. The answers are all on this site.';
    root.innerHTML = '<div class="quiz-progress">Your result</div>' +
      '<div class="score">' + score + ' / ' + questions.length + '</div><p>' + msg + '</p>' +
      '<button type="button" class="btn secondary" id="again">Try again</button>';
    document.getElementById('again').addEventListener('click', function () { i = 0; score = 0; render(); });
  }

  render();
})();
