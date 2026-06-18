injectChrome("practice");

const preselect = getQueryParam("topic");
const topicChoice = document.getElementById("topic-choice");

topicChoice.innerHTML = `
  <label><input type="radio" name="topic" value="all" ${!preselect ? "checked" : ""}> Mixed (all topics)</label>
  ${TOPICS.map(t => `<label><input type="radio" name="topic" value="${t.slug}" ${preselect === t.slug ? "checked" : ""}> ${t.title}</label>`).join("")}
`;

let questions = [];
let current = 0;
let score = 0;
let answered = false;

const QUESTIONS_PER_SESSION = 10;

document.getElementById("start-practice-btn").addEventListener("click", startPractice);
document.getElementById("restart-btn").addEventListener("click", () => {
  document.getElementById("results-area").style.display = "none";
  document.getElementById("setup-card").style.display = "block";
});

function startPractice() {
  const chosen = document.querySelector('input[name="topic"]:checked').value;

  if (chosen === "all") {
    questions = [];
    TOPICS.forEach(t => {
      questions.push(...buildQuestionSet(t.slug, 3).map(q => ({ ...q, topicTitle: t.title })));
    });
    // shuffle and trim
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    questions = questions.slice(0, QUESTIONS_PER_SESSION);
  } else {
    const t = TOPICS.find(t => t.slug === chosen);
    questions = buildQuestionSet(chosen, QUESTIONS_PER_SESSION).map(q => ({ ...q, topicTitle: t.title }));
  }

  current = 0;
  score = 0;
  document.getElementById("setup-card").style.display = "none";
  document.getElementById("practice-area").style.display = "block";
  showQuestion();
}

function showQuestion() {
  answered = false;
  const q = questions[current];
  document.getElementById("q-counter").textContent = `Question ${current + 1} of ${questions.length}`;
  document.getElementById("q-topic-label").textContent = q.topicTitle;
  document.getElementById("q-text").textContent = q.text;
  document.getElementById("answer-input").value = "";
  document.getElementById("answer-input").disabled = false;
  document.getElementById("feedback").innerHTML = "";
  document.getElementById("next-question-btn").disabled = true;
  document.getElementById("submit-answer-btn").disabled = false;
  document.getElementById("progress-fill").style.width = `${(current / questions.length) * 100}%`;
  document.getElementById("answer-input").focus();
}

document.getElementById("submit-answer-btn").addEventListener("click", submitAnswer);
document.getElementById("answer-input").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    if (!answered) submitAnswer(); else nextQuestion();
  }
});

function submitAnswer() {
  if (answered) return;
  answered = true;
  const q = questions[current];
  const given = document.getElementById("answer-input").value;
  const correct = checkAnswer(given, q.answer);
  if (correct) score++;

  const fb = document.getElementById("feedback");
  fb.innerHTML = `<div class="feedback ${correct ? "correct" : "incorrect"}">
      ${correct ? "Correct! ✅" : `Not quite. The correct answer is <strong>${q.answer}</strong>.`}
      <span class="explain">${q.explanation}</span>
    </div>`;

  document.getElementById("answer-input").disabled = true;
  document.getElementById("submit-answer-btn").disabled = true;
  document.getElementById("next-question-btn").disabled = false;
  document.getElementById("next-question-btn").focus();
}

document.getElementById("next-question-btn").addEventListener("click", nextQuestion);

function nextQuestion() {
  if (!answered) return;
  current++;
  if (current >= questions.length) {
    finishPractice();
  } else {
    showQuestion();
  }
}

function finishPractice() {
  document.getElementById("practice-area").style.display = "none";
  document.getElementById("results-area").style.display = "block";
  document.getElementById("progress-fill").style.width = "100%";
  document.getElementById("final-score").textContent = `${score} / ${questions.length}`;
  const pct = Math.round((score / questions.length) * 100);
  let msg = "Keep practising — you'll get there!";
  if (pct >= 90) msg = "Outstanding work!";
  else if (pct >= 70) msg = "Great job — solid understanding!";
  else if (pct >= 50) msg = "Good effort — review the topics you missed.";
  document.getElementById("final-score-text").textContent = `${pct}% correct. ${msg}`;
}
