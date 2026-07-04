// 主控制器：视图路由、事件绑定、流程协调
const SUBJECTS = {
  chinese:  { name: '语文', icon: '📖', color: '#c0392b' },
  math:     { name: '数学', icon: '📐', color: '#2980b9' },
  english:  { name: '英语', icon: '🌐', color: '#27ae60' },
  physics:  { name: '物理', icon: '⚛️', color: '#8e44ad' },
  chemistry:{ name: '化学', icon: '🧪', color: '#d35400' },
  biology:  { name: '生物', icon: '🧬', color: '#16a085' }
};
const App = {
  currentView: 'home', currentSubject: null, currentDifficulty: null,
  correctCount: 0, wrongCount: 0, _selectedOption: null,
  init() { this.renderHome(); },
  renderHome() {
    this.currentView = 'home';
    const stats = Storage.getAllSubjectStats();
    let cards = '';
    Object.entries(SUBJECTS).forEach(([key, s]) => {
      const st = stats[key];
      const rateText = st.rate !== null ? `正确率 ${st.rate}%` : '暂无记录';
      cards += `<div class="subject-card" style="border-left: 4px solid ${s.color}" onclick="App.selectSubject('${key}')"><span class="subject-icon">${s.icon}</span><div class="subject-info"><span class="subject-name">${s.name}</span><span class="subject-stats">${rateText} · ${st.total}题</span></div></div>`;
    });
    document.getElementById('app').innerHTML = `<div id="view-home" class="view"><h2 class="view-title">天津高考复习</h2><p class="view-subtitle">选择科目开始练习</p><div class="subject-grid">${cards}</div></div>`;
  },
  async selectSubject(subjectKey) {
    this.currentSubject = subjectKey; this.currentView = 'difficulty';
    const s = SUBJECTS[subjectKey];
    document.getElementById('app').innerHTML = `<div id="view-difficulty" class="view"><button class="btn-back" onclick="App.renderHome()">&larr; 返回</button><h2 class="view-title">${s.icon} ${s.name}</h2><p class="view-subtitle">选择练习难度</p><div class="diff-buttons"><button class="diff-btn diff-basic" onclick="App.startQuiz('basic')"><span class="diff-label">基础</span><span class="diff-desc">天津市内六区近十年高考题 · 近五年模拟题</span></button><button class="diff-btn diff-advanced" onclick="App.startQuiz('advanced')"><span class="diff-label">进阶</span><span class="diff-desc">含中国南方部分真题 · 高难度综合题</span></button></div></div>`;
  },
  async startQuiz(difficulty) {
    this.currentDifficulty = difficulty; this.currentView = 'quiz';
    this.correctCount = 0; this.wrongCount = 0;
    const key = `${this.currentSubject}_${difficulty}`;
    const data = QuizData[key];
    if (data) {
      QuizEngine.init(data, this.currentSubject, difficulty);
      this.renderQuestion();
    } else {
      document.getElementById('app').innerHTML = `<div class="view"><p style="text-align:center;margin-top:80px;color:#999;">题库加载失败：${key}<br>请刷新页面重试</p></div>`;
    }
  },
  renderQuestion() {
    const q = QuizEngine.getCurrent();
    if (!q) { this.showSummary(); return; }
    const prog = QuizEngine.getProgress();
    const similarBadge = q.isSimilar ? '<div class="similar-badge">🔁 同类巩固题</div>' : '';
    const labels = ['A','B','C','D'];
    let opts = '';
    q.options.forEach((o,i) => { opts += `<div class="option-item" data-index="${i}" onclick="App.selectOption(${i})"><span class="option-label">${labels[i]}</span><span class="option-text">${o}</span></div>`; });
    document.getElementById('app').innerHTML = `<div id="view-quiz" class="view"><div class="quiz-header"><button class="btn-back" onclick="App.renderHome()">&larr; 退出</button><div class="quiz-progress"><div class="progress-bar"><div class="progress-fill" style="width:${(prog.current/prog.total)*100}%"></div></div><span class="progress-text">${prog.current}/${prog.total}</span></div></div>${similarBadge}<div class="question-card" id="questionCard"><div class="question-meta"><span class="question-topic">${q.topic}</span><span class="question-source">${q.source}</span></div><div class="question-text">${q.question}</div><div class="options-list" id="optionsList">${opts}</div><button class="btn-submit" id="btnSubmit" disabled onclick="App.submitAnswer()">提交答案</button><div id="feedbackArea"></div></div></div>`;
    this._selectedOption = null;
  },
  selectOption(index) {
    this._selectedOption = index;
    document.querySelectorAll('.option-item').forEach(el => el.classList.remove('selected'));
    const target = document.querySelector(`.option-item[data-index="${index}"]`);
    if (target) target.classList.add('selected');
    const btn = document.getElementById('btnSubmit');
    if (btn) btn.disabled = false;
  },
  submitAnswer() {
    if (this._selectedOption === null || this._selectedOption === undefined) return;
    const q = QuizEngine.getCurrent();
    const isCorrect = QuizEngine.answer(q.id, this._selectedOption);
    if (isCorrect) this.correctCount++; else { this.wrongCount++; Storage.addWrongQuestion(this.currentSubject, this.currentDifficulty, q); }
    Storage.recordAnswer(this.currentSubject, this.currentDifficulty, isCorrect);
    this.showFeedback(q, isCorrect);
  },
  showFeedback(q, isCorrect) {
    document.querySelectorAll('.option-item').forEach(el => {
      el.style.pointerEvents = 'none';
      const idx = parseInt(el.dataset.index);
      if (idx === q.answer) el.classList.add('correct');
      if (idx === this._selectedOption && !isCorrect) el.classList.add('wrong');
    });
    const submitBtn = document.getElementById('btnSubmit');
    if (submitBtn) submitBtn.style.display = 'none';
    let fb = '';
    if (isCorrect) {
      fb = '<div class="feedback correct-feedback"><div class="feedback-title">✅ 回答正确！</div>';
      if (q.mistakes && q.mistakes.length > 0) {
        fb += '<div class="feedback-section"><strong>⚠️ 易错点提示：</strong><ul>';
        q.mistakes.forEach(m => { fb += `<li>${m}</li>`; });
        fb += '</ul></div>';
      }
    } else {
      fb = '<div class="feedback wrong-feedback"><div class="feedback-title">❌ 回答错误</div>';
      if (q.analysis && q.analysis.length > 0) {
        fb += '<div class="feedback-section"><strong>📝 逐步解析：</strong><ol>';
        q.analysis.forEach(a => { fb += `<li>${a}</li>`; });
        fb += '</ol></div>';
      }
    }
    fb += '</div><button class="btn-next" onclick="App.nextQuestion()">下一题 →</button>';
    document.getElementById('feedbackArea').innerHTML = fb;
  },
  nextQuestion() {
    if (QuizEngine.shouldInsertSimilar()) QuizEngine.insertSimilar();
    const result = QuizEngine.advance();
    if (result.finished) this.showSummary(); else this.renderQuestion();
  },
  showSummary() {
    this.currentView = 'summary';
    const total = this.correctCount + this.wrongCount;
    const rate = total > 0 ? Math.round((this.correctCount / total) * 100) : 0;
    const s = SUBJECTS[this.currentSubject];
    document.getElementById('app').innerHTML = `<div id="view-summary" class="view"><h2 class="view-title">练习完成</h2><p class="view-subtitle">${s.icon} ${s.name} · ${this.currentDifficulty === 'basic' ? '基础' : '进阶'}</p><div class="summary-ring" style="--rate:${rate}"><span class="ring-text">${rate}%</span></div><div class="summary-stats"><div class="stat-item"><span class="stat-num green">${this.correctCount}</span>正确</div><div class="stat-item"><span class="stat-num red">${this.wrongCount}</span>错误</div><div class="stat-item"><span class="stat-num">${total}</span>总题数</div></div><div class="summary-actions"><button class="btn-primary" onclick="App.startQuiz('${this.currentDifficulty}')">再做一次</button><button class="btn-secondary" onclick="App.renderHome()">返回首页</button></div></div>`;
  }
};
document.addEventListener('DOMContentLoaded', () => App.init());