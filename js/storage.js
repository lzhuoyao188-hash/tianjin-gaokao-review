// localStorage 封装：进度持久化、错题记录、正确率统计

const Storage = {
  _key(prefix, subject, difficulty) {
    return `tk_${prefix}_${subject}_${difficulty}`;
  },

  getStats(subject, difficulty) {
    const key = this._key('stats', subject, difficulty);
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : { total: 0, correct: 0, wrong: 0 };
  },

  saveStats(subject, difficulty, stats) {
    const key = this._key('stats', subject, difficulty);
    localStorage.setItem(key, JSON.stringify(stats));
  },

  recordAnswer(subject, difficulty, isCorrect) {
    const stats = this.getStats(subject, difficulty);
    stats.total += 1;
    if (isCorrect) stats.correct += 1;
    else stats.wrong += 1;
    this.saveStats(subject, difficulty, stats);
    return stats;
  },

  getWrongBook(subject, difficulty) {
    const key = this._key('wrong', subject, difficulty);
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  },

  addWrongQuestion(subject, difficulty, question) {
    const wrongs = this.getWrongBook(subject, difficulty);
    if (!wrongs.find(q => q.id === question.id)) {
      wrongs.push({ id: question.id, topic: question.topic, question: question.question, answer: question.answer, analysis: question.analysis, date: Date.now() });
      localStorage.setItem(this._key('wrong', subject, difficulty), JSON.stringify(wrongs));
    }
  },

  getAllSubjectStats() {
    const subjects = ['chinese', 'math', 'english', 'physics', 'chemistry', 'biology'];
    const diffs = ['basic', 'advanced'];
    const result = {};
    subjects.forEach(s => {
      let total = 0, correct = 0;
      diffs.forEach(d => {
        const st = this.getStats(s, d);
        total += st.total;
        correct += st.correct;
      });
      result[s] = { total, correct, rate: total > 0 ? Math.round((correct / total) * 100) : null };
    });
    return result;
  }
};
