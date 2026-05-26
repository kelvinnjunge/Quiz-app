// Quiz application logic
(function () {
  const startBtn = document.getElementById('start-btn');
  const lastScoreEl = document.getElementById('last-score');
  const startScreen = document.getElementById('start-screen');
  const quizScreen = document.getElementById('quiz-screen');
  const resultsScreen = document.getElementById('results-screen');
  const reviewScreen = document.getElementById('review-screen');

  const questionEl = document.getElementById('question');
  const answersEl = document.getElementById('answers');
  const timeEl = document.getElementById('time');
  const progressBar = document.getElementById('progress-bar');
  const feedbackEl = document.getElementById('feedback');

  const finalScoreEl = document.getElementById('final-score');
  const percentageEl = document.getElementById('percentage');
  const letterGradeEl = document.getElementById('letter-grade');
  const reviewBtn = document.getElementById('review-btn');
  const restartBtn = document.getElementById('restart-btn');
  const backBtn = document.getElementById('back-btn');
  const reviewList = document.getElementById('review-list');

  const TOTAL_TIME = 15; // seconds per question
  const NEXT_DELAY = 1500; // ms after answer before next question

  let current = 0;
  let score = 0;
  let timer = null;
  let timeLeft = TOTAL_TIME;
  let answersChosen = [];

  function loadLastScore() {
    const raw = localStorage.getItem('quiz_last_score');
    if (raw) lastScoreEl.textContent = raw + '%';
    else lastScoreEl.textContent = '—';
  }

  function showScreen(screen) {
    [startScreen, quizScreen, resultsScreen, reviewScreen].forEach(s => s.classList.add('hidden'));
    screen.classList.remove('hidden');
  }

  function startQuiz() {
    current = 0;
    score = 0;
    answersChosen = [];
    showScreen(quizScreen);
    renderQuestion();
  }

  function renderQuestion() {
    clearTimer();
    const q = QUESTIONS[current];
    if (!q) return showResults();

    questionEl.textContent = q.question;
    answersEl.innerHTML = '';
    q.choices.forEach((text, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'answer-btn';
      btn.dataset.index = i;
      btn.textContent = text;
      btn.addEventListener('click', () => handleAnswer(i));
      answersEl.appendChild(btn);
    });

    // reset feedback and timer
    feedbackEl.textContent = '';
    timeLeft = TOTAL_TIME;
    timeEl.textContent = timeLeft;
    updateProgressBar();
    timer = setInterval(() => {
      timeLeft -= 1;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) handleTimeout();
    }, 1000);
  }

  function clearTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function handleTimeout() {
    clearTimer();
    markAnswers(null, 'Time up!');
    setTimeout(nextQuestion, NEXT_DELAY);
  }

  function handleAnswer(choice) {
    if (timer === null) return; // already handled
    clearTimer();
    const q = QUESTIONS[current];
    const correct = q.answer;
    const isCorrect = choice === correct;
    if (isCorrect) score += 1;
    answersChosen[current] = choice;
    markAnswers(choice, isCorrect ? 'Correct!' : 'Wrong');
    setTimeout(nextQuestion, NEXT_DELAY);
  }

  function markAnswers(selectedIndex, message) {
    const q = QUESTIONS[current];
    const buttons = Array.from(answersEl.querySelectorAll('button'));
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      const idx = Number(btn.dataset.index);
      if (idx === q.answer) btn.classList.add('answer-correct');
      if (selectedIndex !== null && idx === selectedIndex && idx !== q.answer) btn.classList.add('answer-wrong');
    });
    feedbackEl.textContent = message;
    feedbackEl.className = message === 'Correct!' ? 'correct' : 'wrong';
  }

  function nextQuestion() {
    current += 1;
    if (current >= QUESTIONS.length) showResults();
    else renderQuestion();
  }

  function updateProgressBar() {
    const pct = Math.round((current / QUESTIONS.length) * 100);
    progressBar.style.width = pct + '%';
  }

  function showResults() {
    clearTimer();
    showScreen(resultsScreen);
    finalScoreEl.textContent = score + ' / ' + QUESTIONS.length;
    const pct = Math.round((score / QUESTIONS.length) * 100);
    percentageEl.textContent = pct;
    letterGradeEl.textContent = gradeFromPercentage(pct);
    localStorage.setItem('quiz_last_score', pct);
    loadLastScore();
  }

  function gradeFromPercentage(p) {
    if (p >= 90) return 'A';
    if (p >= 80) return 'B';
    if (p >= 70) return 'C';
    if (p >= 60) return 'D';
    return 'F';
  }

  function showReview() {
    reviewList.innerHTML = '';
    QUESTIONS.forEach((q, i) => {
      const item = document.createElement('div');
      item.className = 'review-item';
      const qEl = document.createElement('div');
      qEl.className = 'q';
      qEl.textContent = (i + 1) + '. ' + q.question;
      const meta = document.createElement('div');
      meta.className = 'meta';
      const chosen = answersChosen[i];
      const chosenText = chosen == null ? 'No answer' : q.choices[chosen];
      const correctText = q.choices[q.answer];
      // Build review meta using text nodes to avoid interpreting HTML in choices
      const yourDiv = document.createElement('div');
      yourDiv.textContent = 'Your answer: ';
      const yourStrong = document.createElement('strong');
      yourStrong.textContent = chosenText;
      yourDiv.appendChild(yourStrong);

      const correctDiv = document.createElement('div');
      correctDiv.textContent = 'Correct answer: ';
      const correctStrong = document.createElement('strong');
      correctStrong.textContent = correctText;
      correctDiv.appendChild(correctStrong);

      meta.appendChild(yourDiv);
      meta.appendChild(correctDiv);
      item.appendChild(qEl);
      item.appendChild(meta);
      reviewList.appendChild(item);
    });
    showScreen(reviewScreen);
  }

  function restartToStart() {
    showScreen(startScreen);
  }

  // Event listeners
  startBtn.addEventListener('click', startQuiz);
  reviewBtn.addEventListener('click', showReview);
  restartBtn.addEventListener('click', startQuiz);
  backBtn.addEventListener('click', restartToStart);

  // Init
  loadLastScore();
  showScreen(startScreen);
})();