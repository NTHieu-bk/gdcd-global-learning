// ===================================================
//  quiz.js — Quiz Engine
// ===================================================

const Quiz = (() => {
  let currentQuiz = [];
  let currentIdx = 0;
  let answers = [];
  let startTime = null;
  let timerInterval = null;

  function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  function startQuiz(questions, containerId, onFinish) {
    currentQuiz = shuffle(questions).slice(0, Math.min(questions.length, 15));
    currentIdx = 0;
    answers = new Array(currentQuiz.length).fill(null);
    startTime = Date.now();
    renderQuestion(containerId, onFinish);
  }

  function renderQuestion(containerId, onFinish) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (currentIdx >= currentQuiz.length) {
      renderResults(containerId, onFinish);
      return;
    }

    const q = currentQuiz[currentIdx];
    const total = currentQuiz.length;
    const progress = ((currentIdx) / total * 100).toFixed(0);

    container.innerHTML = `
      <div class="quiz-progress-header" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;">
        <span class="text-muted" style="font-size:0.85rem;">Câu ${currentIdx + 1} / ${total}</span>
        <span class="text-teal" id="quiz-timer" style="font-size:0.85rem;font-weight:700;">⏱ 00:00</span>
      </div>
      <div class="progress-bar" style="margin-bottom:2rem;">
        <div class="progress-fill" style="width:${progress}%"></div>
      </div>
      <div class="quiz-card" style="animation:fadeInUp 0.3s ease;">
        <div class="quiz-question-num">Câu hỏi ${currentIdx + 1}</div>
        <div class="quiz-question-text">${q.text || q.question}</div>
        <div class="quiz-options" id="quiz-options">
          ${(q.options || []).map((opt, i) => `
            <label class="quiz-option" id="opt-${i}" onclick="Quiz._selectOption(${i}, '${containerId}', ${JSON.stringify(onFinish).replace(/"/g,"'")})" style="cursor:pointer;">
              <input type="radio" name="quiz-ans" value="${i}" style="accent-color:var(--teal)">
              <span>${opt}</span>
            </label>
          `).join('')}
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:1.5rem;gap:0.75rem;">
          ${currentIdx > 0 ? `<button class="btn btn-ghost btn-sm" onclick="Quiz._prev('${containerId}', ${JSON.stringify(onFinish).replace(/"/g,"'")})">← Trước</button>` : ''}
          <button id="quiz-next-btn" class="btn btn-primary btn-sm" onclick="Quiz._next('${containerId}', ${JSON.stringify(onFinish).replace(/"/g,"'")})" ${answers[currentIdx] === null ? 'disabled style="opacity:0.5;cursor:not-allowed"' : ''}>
            ${currentIdx === total - 1 ? '✅ Nộp bài' : 'Tiếp theo →'}
          </button>
        </div>
      </div>
    `;

    // Restore answer if revisiting
    if (answers[currentIdx] !== null) {
      const opt = document.getElementById(`opt-${answers[currentIdx]}`);
      if (opt) opt.classList.add('selected');
    }

    // Start/continue timer
    startTimer();
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
      const s = String(elapsed % 60).padStart(2, '0');
      const el = document.getElementById('quiz-timer');
      if (el) el.textContent = `⏱ ${m}:${s}`;
    }, 1000);
  }

  function _selectOption(idx, containerId, onFinish) {
    answers[currentIdx] = idx;
    document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
    document.getElementById(`opt-${idx}`)?.classList.add('selected');
    const nextBtn = document.getElementById('quiz-next-btn');
    if (nextBtn) { nextBtn.disabled = false; nextBtn.style.opacity = '1'; nextBtn.style.cursor = 'pointer'; }
  }

  function _next(containerId, onFinish) {
    if (answers[currentIdx] === null) {
      showToast('Hãy chọn một đáp án trước!', 'error');
      return;
    }
    currentIdx++;
    renderQuestion(containerId, onFinish);
  }

  function _prev(containerId, onFinish) {
    if (currentIdx > 0) { currentIdx--; renderQuestion(containerId, onFinish); }
  }

  function renderResults(containerId, onFinish) {
    if (timerInterval) clearInterval(timerInterval);
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
    const s = String(elapsed % 60).padStart(2, '0');

    let correct = 0;
    currentQuiz.forEach((q, i) => {
      if (answers[i] === q.correct) correct++;
    });

    const score = Math.round((correct / currentQuiz.length) * 10 * 10) / 10;
    const pct = Math.round(correct / currentQuiz.length * 100);
    const grade = pct >= 90 ? { label: 'Xuất sắc 🏆', color: 'var(--gold)' }
      : pct >= 80 ? { label: 'Giỏi 🌟', color: 'var(--teal)' }
      : pct >= 65 ? { label: 'Khá 👍', color: 'var(--blue)' }
      : pct >= 50 ? { label: 'Trung bình 📚', color: 'var(--purple-light)' }
      : { label: 'Cần cố gắng thêm 💪', color: 'var(--rose)' };

    // Save to localStorage
    const history = JSON.parse(localStorage.getItem('quizHistory') || '[]');
    const user = JSON.parse(localStorage.getItem('gdcdUser') || '{}');
    history.push({
      date: new Date().toLocaleDateString('vi-VN'),
      time: `${m}:${s}`,
      correct,
      total: currentQuiz.length,
      score,
      name: user.name || 'Học sinh',
      class: user.class || ''
    });
    localStorage.setItem('quizHistory', JSON.stringify(history));

    // Update XP
    const xp = parseInt(localStorage.getItem('gdcdXP') || '0') + correct * 10;
    localStorage.setItem('gdcdXP', xp);

    if (pct >= 80) launchConfetti();

    const container = document.getElementById(containerId);
    container.innerHTML = `
      <div class="score-display" style="animation:scaleIn 0.5s ease;">
        <div class="score-circle" style="background:${grade.color};">
          <span class="score-num">${score}</span>
          <span class="score-label">/ 10 điểm</span>
        </div>
        <h2 style="font-size:1.8rem;margin-bottom:0.5rem;">${grade.label}</h2>
        <p style="color:var(--text-secondary);margin-bottom:2rem;">Đúng ${correct}/${currentQuiz.length} câu • Thời gian: ${m}:${s} • +${correct * 10} XP</p>
        
        <div style="text-align:left;margin-bottom:2rem;">
          <h3 style="margin-bottom:1rem;font-size:1rem;">📋 Đáp án chi tiết</h3>
          ${currentQuiz.map((q, i) => {
            const isCorrect = answers[i] === q.correct;
            return `
              <div style="padding:0.75rem;border-radius:var(--radius-md);border:1px solid ${isCorrect ? '#22c55e33' : '#f43f5e33'};background:${isCorrect ? 'rgba(34,197,94,0.06)' : 'rgba(244,63,94,0.06)'};margin-bottom:0.5rem;">
                <div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:0.4rem;">
                  <span style="flex-shrink:0;">${isCorrect ? '✅' : '❌'}</span>
                  <span style="font-size:0.875rem;font-weight:600;">${q.text || q.question}</span>
                </div>
                ${!isCorrect ? `<p style="font-size:0.775rem;color:var(--teal);margin-left:24px;">✓ Đáp án đúng: ${(q.options || [])[q.correct]}</p>` : ''}
                <p style="font-size:0.75rem;color:var(--text-muted);margin-left:24px;margin-top:0.25rem;">💡 ${q.explanation || ''}</p>
              </div>`;
          }).join('')}
        </div>
        
        <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="Quiz.restart('${containerId}')">🔄 Làm lại</button>
          <a href="study-guide.html" class="btn btn-outline">📚 Ôn tập thêm</a>
        </div>
      </div>
    `;

    if (typeof onFinish === 'function') onFinish(score, correct, currentQuiz.length);
  }

  function restart(containerId) {
    currentIdx = 0;
    answers = new Array(currentQuiz.length).fill(null);
    startTime = Date.now();
    renderQuestion(containerId, null);
  }

  function launchConfetti() {
    const colors = ['#00d4b8', '#7c3aed', '#fbbf24', '#f43f5e', '#3b82f6'];
    for (let i = 0; i < 60; i++) {
      setTimeout(() => {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.cssText = `
          left: ${Math.random() * 100}vw;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          width: ${Math.random() * 10 + 5}px;
          height: ${Math.random() * 10 + 5}px;
          border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
          animation-duration: ${Math.random() * 2 + 2}s;
          animation-delay: ${Math.random() * 0.5}s;
        `;
        document.body.appendChild(piece);
        setTimeout(() => piece.remove(), 4000);
      }, i * 30);
    }
  }

  return { startQuiz, renderQuestion, _selectOption, _next, _prev, renderResults, restart, launchConfetti };
})();
