import { useState, useMemo } from 'react';

const SUBJECTS = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Computer Science', 'History', 'Geography'];
const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];

const INITIAL_QUESTIONS = [
  { id: 1, question: "What is the derivative of x³ + 2x²?", options: ["3x² + 4x", "x² + 4x", "3x + 4"], answer: 0, subject: "Mathematics", difficulty: "Easy" },
  { id: 2, question: "Newton's 2nd Law formula?", options: ["F = ma", "E = mc²", "F = ma²"], answer: 0, subject: "Physics", difficulty: "Easy" },
  { id: 3, question: "Cell division process?", options: ["Mitosis", "Photosynthesis", "Digestion"], answer: 0, subject: "Biology", difficulty: "Medium" },
  { id: 4, question: "UX stands for?", options: ["User Experience", "Unit Execution", "Unix System"], answer: 0, subject: "Computer Science", difficulty: "Easy" },
  { id: 5, question: "Integral of 2x?", options: ["x² + C", "x + C", "2x + C"], answer: 0, subject: "Mathematics", difficulty: "Easy" },
  { id: 6, question: "pH scale range?", options: ["0-14", "1-7", "0-10"], answer: 0, subject: "Chemistry", difficulty: "Easy" },
  { id: 7, question: "Earth's natural satellite?", options: ["Moon", "Mars", "Sun"], answer: 0, subject: "Geography", difficulty: "Easy" },
  { id: 8, question: "What is photosynthesis?", options: ["Converting light to energy", "Breaking down food", "Storing water"], answer: 0, subject: "Biology", difficulty: "Medium" },
  { id: 9, question: "Calculate: 5! =", options: ["120", "60", "24"], answer: 0, subject: "Mathematics", difficulty: "Easy" },
  { id: 10, question: "Speed of light?", options: ["3×10⁸ m/s", "3×10⁶ m/s", "1.5×10⁸ m/s"], answer: 0, subject: "Physics", difficulty: "Medium" },
];

export default function ExamPrep({ isOpen, onClose }) {
  const [questions] = useState(INITIAL_QUESTIONS);
  const [filterSubject, setFilterSubject] = useState('All');
  const [filterDifficulty, setFilterDifficulty] = useState('All');
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  const filtered = useMemo(() => {
    return questions.filter(q => {
      if (filterSubject !== 'All' && q.subject !== filterSubject) return false;
      if (filterDifficulty !== 'All' && q.difficulty !== filterDifficulty) return false;
      return true;
    });
  }, [questions, filterSubject, filterDifficulty]);

  const getScoreBadge = (s, total) => {
    const pct = s / total;
    if (pct >= 0.8) return { emoji: '🏆', label: 'Excellent', color: 'text-yellow-400' };
    if (pct >= 0.6) return { emoji: '👍', label: 'Good Job', color: 'text-green-400' };
    if (pct >= 0.4) return { emoji: '📚', label: 'Keep Learning', color: 'text-amber-400' };
    return { emoji: '💪', label: 'Try Again', color: 'text-red-400' };
  };

  const startQuiz = () => {
    setCurrentQ(0);
    setSelected(null);
    setSubmitted(false);
    setScore(0);
    setShowResults(false);
    setWrongAnswers([]);
    setStarted(true);
  };

  const submitAnswer = () => {
    if (selected === null) return;
    setSubmitted(true);
    if (selected === filtered[currentQ].answer) {
      setScore(prev => prev + 1);
    } else {
      setWrongAnswers(prev => [...prev, { ...filtered[currentQ], yourAnswer: selected }]);
    }
  };

  const nextQuestion = () => {
    if (currentQ < filtered.length - 1) {
      setCurrentQ(prev => prev + 1);
      setSelected(null);
      setSubmitted(false);
    } else {
      setShowResults(true);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-3xl mx-auto mt-16 mb-8 glass-card p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-2xl shadow-lg shadow-rose-500/20">📝</div>
            <div>
              <h3 className="text-white font-bold text-xl">Exam Preparation</h3>
              <p className="text-gray-400 text-sm">Test your knowledge with AI-generated quizzes</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white flex items-center justify-center">✕</button>
        </div>

        {!started ? (
          <div className="space-y-6">
            <div className="glass-panel p-5">
              <h4 className="text-white font-medium mb-3">Customize Your Quiz</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm block mb-1">Subject</label>
                  <select value={filterSubject} onChange={e => setFilterSubject(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm">
                    {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-gray-400 text-sm block mb-1">Difficulty</label>
                  <select value={filterDifficulty} onChange={e => setFilterDifficulty(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm">
                    {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between glass-panel p-5">
              <div>
                <p className="text-gray-400 text-sm">Available Questions</p>
                <p className="text-white text-3xl font-bold">{filtered.length}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Subjects</p>
                <p className="text-white text-3xl font-bold">{new Set(filtered.map(q => q.subject)).size}</p>
              </div>
              <button onClick={startQuiz} disabled={filtered.length === 0} className="glass-btn text-lg px-8 py-3 disabled:opacity-50">
                Start Quiz 🚀
              </button>
            </div>
          </div>
        ) : showResults ? (
          (() => {
            const badge = getScoreBadge(score, filtered.length);
            return (
              <div className="text-center space-y-6 animate-fade-in py-10">
                <div className="text-8xl animate-float">{badge.emoji}</div>
                <h3 className="text-white text-3xl font-bold">Quiz Complete!</h3>
                <div className="text-6xl font-bold gradient-text">{score}/{filtered.length}</div>
                <p className={`font-medium ${badge.color}`}>{badge.label}</p>
                <div className="w-full max-w-xs mx-auto bg-white/10 rounded-full h-3">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all" style={{ width: `${(score / filtered.length) * 100}%` }} />
                </div>

                {wrongAnswers.length > 0 && (
                  <div className="glass-panel p-5 text-left max-w-lg mx-auto">
                    <h5 className="text-white font-medium mb-3">Review Your Mistakes</h5>
                    <ul className="space-y-3">
                      {wrongAnswers.map((q, i) => (
                        <li key={i} className="text-sm">
                          <p className="text-gray-300 mb-1">{q.question}</p>
                          <p className="text-red-400">Your answer: {q.options[q.yourAnswer]}</p>
                          <p className="text-green-400">Correct: {q.options[q.answer]}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex gap-3 justify-center pt-4">
                  <button onClick={startQuiz} className="glass-btn">Restart Quiz</button>
                  <button onClick={() => { setStarted(false); setShowResults(false); }} className="glass-btn-secondary">Back to Setup</button>
                </div>
              </div>
            );
          })()
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-indigo-400 text-sm font-medium">Question {currentQ + 1} / {filtered.length}</span>
                <div className="w-48 bg-white/10 rounded-full h-2 mt-2">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full" style={{ width: `${((currentQ + 1) / filtered.length) * 100}%` }} />
                </div>
              </div>
              {currentQ > 0 && (
                <button onClick={() => { setCurrentQ(prev => prev - 1); setSelected(null); setSubmitted(false); }} className="glass-btn-secondary text-sm">← Back</button>
              )}
            </div>

            <div className="glass-panel p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400">{filtered[currentQ]?.subject}</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full ${filtered[currentQ]?.difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-400' : filtered[currentQ]?.difficulty === 'Hard' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'}`}>{filtered[currentQ]?.difficulty}</span>
              </div>
              <p className="text-white text-lg font-medium whitespace-pre-wrap">{filtered[currentQ]?.question}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filtered[currentQ]?.options.map((opt, i) => {
                const isSelected = selected === i;
                const isCorrect = i === filtered[currentQ].answer;
                let styleClass = 'glass hover:border-white/30';
                if (submitted) {
                  if (isCorrect) styleClass = 'border-emerald-500/50 bg-emerald-500/10';
                  else if (isSelected) styleClass = 'border-red-500/50 bg-red-500/10';
                } else if (isSelected) {
                  styleClass = 'border-indigo-500/50 bg-indigo-500/10';
                }
                return (
                  <button
                    key={i}
                    onClick={() => !submitted && setSelected(i)}
                    disabled={submitted}
                    className={`p-4 rounded-xl text-left transition-all ${styleClass} ${submitted && isCorrect ? 'animate-glow' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold ${selected === i ? 'bg-indigo-500 text-white' : 'bg-white/10 text-gray-400'}`}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="text-gray-200 text-sm flex-1">{opt}</span>
                      {submitted && isCorrect && <span className="text-emerald-400">✓</span>}
                      {submitted && isSelected && !isCorrect && <span className="text-red-400">✕</span>}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end gap-3">
              {!submitted ? (
                <button onClick={submitAnswer} disabled={selected === null} className="glass-btn disabled:opacity-50">
                  Submit Answer
                </button>
              ) : (
                <button onClick={nextQuestion} className="glass-btn">
                  {currentQ < filtered.length - 1 ? 'Next Question →' : 'See Results 🎉'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
