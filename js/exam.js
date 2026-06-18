injectChrome("exam");

let examQuestions = [];
let examAnswers = [];
let examIndex = 0;
let timeLeftSeconds = 0;
let timerInterval = null;

document.getElementById("start-exam-btn").addEventListener("click", startExam);

function buildMixedPaper(count) {
  const perTopic = Math.max(1, Math.floor(count / TOPICS.length));
  let pool = [];
  TOPICS.forEach(t => {
    pool.push(...buildQuestionSet(t.slug, perTopic).map(q => ({ ...q, topicTitle: t.title })));
  });
  // top up if short, using random topics
  while (pool.length < count) {
    const t = TOPICS[Math.floor(Math.random() * TOPICS.length)];
    const extra = buildQuestionSet(t.slug, 1).map(q => ({ ...q, topicTitle: t.title }));
    pool.push(...extra);
  }
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

function startExam() {
  const count = Number(document.querySelector('input[name="length"]:checked').value);
  examQuestions = buildMixedPaper(count);
  examAnswers = new Array(examQuestions.length).fill("");
  examIndex = 0;
  timeLeftSeconds = count * 48; // ~48 seconds per question

  document.getElementById("setup-card").style.display = "none";
  document.getElementById("exam-area").style.display = "block";

  showExamQuestion();
  startTimer();
}

function startTimer() {
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeLeftSeconds--;
    updateTimerDisplay();
    if (timeLeftSeconds <= 0) {
      clearInterval(timerInterval);
      finishExam();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(timeLeftSeconds / 60);
  const s = timeLeftSeconds % 60;
  const el = document.getElementById("exam-timer");
  el.textContent = `⏱ ${m}:${String(s).padStart(2, "0")}`;
  el.classList.toggle("low-time", timeLeftSeconds <= 30);
}

function showExamQuestion() {
  saveCurrentAnswer();
  const q = examQuestions[examIndex];
  document.getElementById("exam-counter").textContent = `Question ${examIndex + 1} of ${examQuestions.length}`;
  document.getElementById("exam-topic-label").textContent = q.topicTitle;
  document.getElementById("exam-q-text").textContent = q.text;
  document.getElementById("exam-answer-input").value = examAnswers[examIndex] || "";
  document.getElementById("exam-progress-fill").style.width = `${(examIndex / examQuestions.length) * 100}%`;

  document.getElementById("exam-prev-btn").disabled = examIndex === 0;
  const isLast = examIndex === examQuestions.length - 1;
  document.getElementById("exam-next-btn").style.display = isLast ? "none" : "inline-block";
  document.getElementById("exam-submit-btn").style.display = isLast ? "inline-block" : "none";

  document.getElementById("exam-answer-input").focus();
}

function saveCurrentAnswer() {
  const input = document.getElementById("exam-answer-input");
  if (examQuestions.length) examAnswers[examIndex] = input.value;
}

document.getElementById("exam-next-btn").addEventListener("click", () => {
  saveCurrentAnswer();
  if (examIndex < examQuestions.length - 1) {
    examIndex++;
    showExamQuestion();
  }
});

document.getElementById("exam-prev-btn").addEventListener("click", () => {
  saveCurrentAnswer();
  if (examIndex > 0) {
    examIndex--;
    showExamQuestion();
  }
});

document.getElementById("exam-submit-btn").addEventListener("click", () => {
  saveCurrentAnswer();
  clearInterval(timerInterval);
  finishExam();
});

document.getElementById("exam-restart-btn").addEventListener("click", () => {
  document.getElementById("exam-results").style.display = "none";
  document.getElementById("setup-card").style.display = "block";
});

function finishExam() {
  saveCurrentAnswer();
  document.getElementById("exam-area").style.display = "none";
  document.getElementById("exam-results").style.display = "block";

  let score = 0;
  const list = document.getElementById("exam-review-list");
  list.innerHTML = examQuestions.map((q, i) => {
    const given = examAnswers[i] || "";
    const correct = given && checkAnswer(given, q.answer);
    if (correct) score++;
    return `<li class="${correct ? "right" : "wrong"}">
        <strong>Q${i + 1} (${q.topicTitle}):</strong> ${q.text}<br>
        Your answer: <strong>${given || "(no answer)"}</strong>
        ${correct ? "✅" : `— Correct answer: <strong>${q.answer}</strong>`}
        <div class="explain" style="margin-top:.3rem;color:var(--muted);">${q.explanation}</div>
      </li>`;
  }).join("");

  document.getElementById("exam-final-score").textContent = `${score} / ${examQuestions.length}`;
  const pct = Math.round((score / examQuestions.length) * 100);
  let msg = "Have another go and review the topics you found tricky.";
  if (pct >= 90) msg = "Excellent! That's a top mark.";
  else if (pct >= 70) msg = "Well done — a strong result.";
  else if (pct >= 50) msg = "A fair result — revisit a few topics and try again.";
  document.getElementById("exam-final-text").textContent = `${pct}% — ${msg}`;
}
