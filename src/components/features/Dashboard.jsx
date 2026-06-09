import { useState, useEffect, useMemo } from 'react';
import { useLocalStorage, getGreeting } from '../../utils';

export default function Dashboard({ isOpen, onClose, onOpenFeatures }) {
  const [user, setUser] = useLocalStorage('studygenius_user', null);
  const [stats, setStats] = useLocalStorage('studygenius_stats', null);
  const [activeTab, setActiveTab] = useState('overview');
  const [greeting] = useState(getGreeting());

  const defaultStats = {
    streak: 7,
    hoursStudied: 42.5,
    chaptersCompleted: 15,
    examsTaken: 8,
    averageScore: 78,
    weeklyGoal: 25,
    completedSessions: 18,
    subjects: { Physics: { hours: 12, score: 85 }, Mathematics: { hours: 15, score: 92 }, Chemistry: { hours: 8, score: 70 }, Biology: { hours: 7.5, score: 80 } },
    achievements: [
      { id: 1, title: "7-Day Streak", desc: "Studied 7 consecutive days", icon: "🔥", unlocked: true },
      { id: 2, title: "Quick Learner", desc: "10 hours studied in a week", icon: "⚡", unlocked: true },
      { id: 3, title: "Subject Master", desc: "Score 90% in 2 subjects", icon: "🏆", unlocked: true },
      { id: 4, title: "Quiz Champion", desc: "Complete 5 exams", icon: "🎯", unlocked: false },
      { id: 5, title: "Note Taker", desc: "Create 20 notes", icon: "📝", unlocked: false },
      { id: 6, title: "Flashcard Pro", desc: "Study 100 cards", icon: "🃏", unlocked: false },
    ],
  };

  if (!stats) {
    setStats(defaultStats);
  }

  useEffect(() => {
    const stored = localStorage.getItem('studygenius_stats');
    if (stored) setStats(JSON.parse(stored));
  }, [isOpen]);

  const currentStats = stats || defaultStats;

  const weeksData = [
    { day: 'Mon', hours: 3.5, sessions: 4 },
    { day: 'Tue', hours: 2.0, sessions: 3 },
    { day: 'Wed', hours: 4.5, sessions: 5 },
    { day: 'Thu', hours: 1.5, sessions: 2 },
    { day: 'Fri', hours: 3.0, sessions: 4 },
    { day: 'Sat', hours: 5.0, sessions: 6 },
    { day: 'Sun', hours: 2.5, sessions: 3 },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-6xl mx-auto mt-16 mb-8 glass-card p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-2xl shadow-lg shadow-violet-500/20">📊</div>
            <div>
              <h3 className="text-white font-bold text-xl">Progress Dashboard</h3>
              <p className="text-gray-400 text-sm">Track your learning journey</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white flex items-center justify-center">✕</button>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto">
          {['overview', 'achievements', 'subjects'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap transition-all ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : 'glass text-gray-400 hover:text-white'}`}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <h4 className="text-white text-lg font-medium">{greeting}, {user?.name?.split(' ')[0] || 'Student'}!</h4>
              <span className="text-2xl">👋</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Study Streak', value: `${currentStats.streak} days`, icon: '🔥', color: 'from-orange-500 to-red-500' },
                { label: 'Hours Studied', value: `${currentStats.hoursStudied}h`, icon: '⏱️', color: 'from-cyan-500 to-blue-500' },
                { label: 'Avg Score', value: `${currentStats.averageScore}%`, icon: '📈', color: 'from-green-500 to-emerald-500' },
                { label: 'Exams Taken', value: currentStats.examsTaken, icon: '📝', color: 'from-purple-500 to-pink-500' },
              ].map((stat, i) => (
                <div key={i} className="glass-card p-4 animate-fade-in">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{stat.icon}</span>
                    <span className={`text-xs px-2 py-1 rounded-full bg-gradient-to-r ${stat.color} text-white`}>
                      +{Math.floor(Math.random() * 10) + 1}%
                    </span>
                  </div>
                  <p className="text-white text-2xl font-bold">{stat.value}</p>
                  <p className="text-gray-500 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="glass-panel p-5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">Weekly Activity</h4>
                <span className="text-xs text-gray-500">Hours per day</span>
              </div>
              <div className="flex items-end gap-2 h-32">
                {weeksData.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full bg-gradient-to-t from-indigo-600 to-purple-500 rounded-xl relative group" style={{ height: `${(d.hours / 6) * 100}%` }}>
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-dark-900 px-2 py-0.5 rounded text-indigo-400 text-xs opacity-0 group-hover:opacity-100 transition-opacity">{d.hours}h</div>
                    </div>
                    <span className="text-xs text-gray-500">{d.day}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
                <span className="text-gray-500 text-xs">Weekly goal: {currentStats.weeklyGoal}h</span>
                <span className="text-indigo-400 text-xs font-medium">Total: {weeksData.reduce((s, d) => s + d.hours, 0)}h this week</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-panel p-5">
                <h4 className="text-white font-medium mb-3">Quick Actions</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "AI Tutor", icon: "🤖", action: 'ai-chat' },
                    { label: "PDF Summary", icon: "📄", action: 'pdf' },
                    { label: "Smart Notes", icon: "📝", action: 'notes' },
                    { label: "Flashcards", icon: "🃏", action: 'flashcards' },
                    { label: "Study Plan", icon: "📅", action: 'planner' },
                    { label: "Exam Prep", icon: "📝", action: 'exams' },
                  ].map(a => (
                    <button key={a.action} onClick={() => { onClose(); setTimeout(() => onOpenFeatures(a.action), 150); }} className="glass-btn-secondary p-3 flex flex-col items-center gap-1.5 hover:border-indigo-500/30 transition-all">
                      <span className="text-xl">{a.icon}</span>
                      <span className="text-xs text-gray-300">{a.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="glass-panel p-5">
                <h4 className="text-white font-medium mb-3">Weekly Goal Progress</h4>
                <div className="w-full bg-white/10 rounded-full h-4 mb-3">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-4 rounded-full transition-all" style={{ width: `${(currentStats.completedSessions / currentStats.weeklyGoal) * 100}%` }} />
                </div>
                <p className="text-gray-400 text-sm">{currentStats.completedSessions} / {currentStats.weeklyGoal} sessions</p>
                <div className="mt-4 space-y-2">
                  {Object.entries(currentStats.subjects).slice(0, 3).map(([sub, data]) => (
                    <div key={sub} className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">{sub}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-white/10 rounded-full h-1.5">
                          <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${data.score}%` }} />
                        </div>
                        <span className="text-xs text-indigo-400 w-8">{data.score}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {currentStats.achievements.map(a => (
              <div key={a.id} className={`glass-card p-4 ${a.unlocked ? 'border-indigo-500/30' : 'opacity-50'}`}>
                <div className="text-4xl mb-2">{a.unlocked ? a.icon : '🔒'}</div>
                <h5 className="text-white font-medium text-sm">{a.title}</h5>
                <p className="text-gray-500 text-xs mt-1">{a.desc}</p>
                {!a.unlocked && <span className="text-xs text-gray-600 mt-2 block">Keep learning to unlock</span>}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'subjects' && (
          <div className="space-y-4">
            {Object.entries(currentStats.subjects).map(([sub, data]) => (
              <div key={sub} className="glass-panel p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium">{sub}</span>
                  <span className={`text-sm font-bold ${data.score >= 80 ? 'text-green-400' : data.score >= 60 ? 'text-amber-400' : 'text-red-400'}`}>{data.score}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full" style={{ width: `${data.score}%` }} />
                </div>
                <p className="text-gray-500 text-xs mt-2">{data.hours} hours studied</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
