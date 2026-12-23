const STORAGE_KEY = "studyhub_progress_v1";

const els = {
  dashboardView: document.getElementById("dashboardView"),
  practiceView: document.getElementById("practiceView"),
  summaryView: document.getElementById("summaryView"),
  courseGrid: document.getElementById("courseGrid"),
  streakLabel: document.getElementById("streakLabel"),
  skillTitle: document.getElementById("skillTitle"),
  questionCounter: document.getElementById("questionCounter"),
  practiceProgress: document.getElementById("practiceProgress"),
  questionPrompt: document.getElementById("questionPrompt"),
  choicesList: document.getElementById("choicesList"),
  hintToggle: document.getElementById("hintToggle"),
  hintBox: document.getElementById("hintBox"),
  feedbackBox: document.getElementById("feedbackBox"),
  checkBtn: document.getElementById("checkBtn"),
  nextBtn: document.getElementById("nextBtn"),
  summaryBadge: document.getElementById("summaryBadge"),
  summaryTitle: document.getElementById("summaryTitle"),
  summaryScore: document.getElementById("summaryScore")
};

let progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
let activeCourse = null;
let currentIndex = 0;
let selectedChoice = null;
let correctCount = 0;
let answered = false;

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function showView(name) {
  els.dashboardView.classList.toggle("hidden", name !== "dashboard");
  els.practiceView.classList.toggle("hidden", name !== "practice");
  els.summaryView.classList.toggle("hidden", name !== "summary");
}

function renderDashboard() {
  showView("dashboard");
  let masteredCount = 0;
  els.courseGrid.innerHTML = "";

  COURSES.forEach((course) => {
    const best = progress[course.id] || 0;
    if (best === 100) masteredCount += 1;

    const card = document.createElement("article");
    card.className = "course-card";
    card.innerHTML = `
      <span class="course-tag">${course.category}</span>
      <h2>${course.title}</h2>
      <p>${course.description}</p>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${best}%"></div>
      </div>
      <div class="mastery-row">
        <span>${best === 100 ? "Mastered" : best > 0 ? "In progress" : "Not started"}</span>
        <span>${best}%</span>
      </div>
      <button class="btn btn-primary" data-id="${course.id}">
        ${best > 0 ? "Practice again" : "Start"}
      </button>
    `;
    card.querySelector("button").addEventListener("click", () => startCourse(course));
    els.courseGrid.appendChild(card);
  });

  els.streakLabel.textContent = masteredCount;
}

function startCourse(course) {
  activeCourse = course;
  currentIndex = 0;
  correctCount = 0;
  showView("practice");
  renderQuestion();
}

function renderQuestion() {
  const q = activeCourse.questions[currentIndex];
  const total = activeCourse.questions.length;

  selectedChoice = null;
  answered = false;

  els.skillTitle.textContent = activeCourse.title;
  els.questionCounter.textContent = `${currentIndex + 1} / ${total}`;
  els.practiceProgress.style.width = `${(currentIndex / total) * 100}%`;
  els.questionPrompt.textContent = q.prompt;

  els.hintBox.textContent = q.hint;
  els.hintBox.classList.add("hidden");
  els.feedbackBox.classList.add("hidden");
  els.checkBtn.disabled = true;
  els.checkBtn.classList.remove("hidden");
  els.nextBtn.classList.add("hidden");

  els.choicesList.innerHTML = "";
  q.choices.forEach((choice, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.type = "button";
    btn.textContent = choice;
    btn.addEventListener("click", () => {
      if (answered) return;
      selectedChoice = idx;
      els.checkBtn.disabled = false;
      document
        .querySelectorAll(".choice-btn")
        .forEach((b, i) => b.classList.toggle("selected", i === idx));
    });
    els.choicesList.appendChild(btn);
  });
}

function checkAnswer() {
  if (selectedChoice === null || answered) return;
  answered = true;

  const q = activeCourse.questions[currentIndex];
  const isCorrect = selectedChoice === q.answerIndex;
  if (isCorrect) correctCount += 1;

  document.querySelectorAll(".choice-btn").forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answerIndex) btn.classList.add("correct");
    if (idx === selectedChoice && !isCorrect) btn.classList.add("incorrect");
  });

  els.feedbackBox.className = `feedback-box ${isCorrect ? "ok" : "bad"}`;
  els.feedbackBox.textContent = `${isCorrect ? "Correct! " : "Not quite. "}${q.explanation}`;
  els.feedbackBox.classList.remove("hidden");

  els.checkBtn.classList.add("hidden");
  els.nextBtn.textContent =
    currentIndex + 1 === activeCourse.questions.length ? "See results" : "Next question";
  els.nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  currentIndex += 1;
  if (currentIndex < activeCourse.questions.length) {
    renderQuestion();
  } else {
    finishCourse();
  }
}

function finishCourse() {
  const total = activeCourse.questions.length;
  const pct = Math.round((correctCount / total) * 100);
  const prevBest = progress[activeCourse.id] || 0;
  progress[activeCourse.id] = Math.max(prevBest, pct);
  saveProgress();

  els.practiceProgress.style.width = "100%";
  els.summaryBadge.textContent = pct === 100 ? "Skill mastered" : "Practice complete";
  els.summaryTitle.textContent = pct === 100 ? "Awesome job!" : "Keep going!";
  els.summaryScore.textContent = `You scored ${correctCount} out of ${total} (${pct}%) on ${activeCourse.title}.`;
  showView("summary");
}

document.getElementById("homeBtn").addEventListener("click", renderDashboard);
document.getElementById("backBtn").addEventListener("click", renderDashboard);
document.getElementById("doneBtn").addEventListener("click", renderDashboard);
document.getElementById("retryBtn").addEventListener("click", () => startCourse(activeCourse));
els.hintToggle.addEventListener("click", () => els.hintBox.classList.toggle("hidden"));
els.checkBtn.addEventListener("click", checkAnswer);
els.nextBtn.addEventListener("click", nextQuestion);

renderDashboard();
