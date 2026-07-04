// 做题引擎：选题、判题、同类题推送

const QuizEngine = {
  questions: [],
  queue: [],
  currentIndex: 0,
  batchSize: 5,
  batchWrongTopics: [],
  subject: '',
  difficulty: '',

  init(allQuestions, subject, difficulty) {
    this.subject = subject;
    this.difficulty = difficulty;
    this.questions = this._shuffle([...allQuestions]);
    this.queue = [...this.questions];
    this.currentIndex = 0;
    this.batchWrongTopics = [];
  },

  _shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  getCurrent() {
    if (this.currentIndex >= this.queue.length) return null;
    return this.queue[this.currentIndex];
  },

  getProgress() {
    return { current: this.currentIndex + 1, total: this.queue.length };
  },

  answer(questionId, selectedIndex) {
    const q = this.queue[this.currentIndex];
    if (!q || q.id !== questionId) return null;
    const isCorrect = selectedIndex === q.answer;
    if (!isCorrect) {
      this.batchWrongTopics.push(q.topic);
    }
    return isCorrect;
  },

  advance() {
    this.currentIndex++;
    if (this.currentIndex >= this.queue.length) {
      return { finished: true };
    }
    return { finished: false };
  },

  shouldInsertSimilar() {
    if (this.batchWrongTopics.length === 0) return false;
    return (this.currentIndex > 0 && this.currentIndex % this.batchSize === 0);
  },

  insertSimilar() {
    const topics = [...new Set(this.batchWrongTopics)];
    this.batchWrongTopics = [];
    const candidates = this.questions.filter(q =>
      topics.includes(q.topic) && !this.queue.includes(q)
    );
    if (candidates.length === 0) return false;
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    this.queue.splice(this.currentIndex, 0, { ...picked, isSimilar: true });
    return true;
  },

  isDone() {
    return this.currentIndex >= this.queue.length;
  }
};
