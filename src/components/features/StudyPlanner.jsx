import { useState, useEffect, useMemo } from 'react';

const TASKS_INIT = [
  { id: 1, title: "Review calculus chapter 3", subject: "Mathematics", date: new Date().toISOString().split('T')[0], completed: false, priority: "High" },
  { id: 2, title: "Write biology lab report", subject: "Biology", date: new Date(Date.now() + 86400000).toISOString().split('T')[0], completed: false, priority: "Medium" },
  { id: 3, title: "Study physics formulas", subject: "Physics", date: new Date(Date.now() + 172800000).toISOString().split('T')[0], completed: false, priority: "Low" },
];

const WEEK_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function StudyPlanner({ isOpen, onClose }) {
  const [tasks, setTasks] = useState(TASKS_INIT);
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Mathematics');
  const [newDate, setNewDate] = useState(new Date().toISOString().split('T')[0]);
  const [newPriority, setNewPriority] = useState('Medium');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [viewMode, setViewMode] = useState('list');

  const weekDates = useMemo(() => {
    const curr = new Date();
    const start = new Date(curr.setDate(curr.getDate() - curr.getDay()));
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d.toISOString().split('T')[0];
    });
  }, []);

  const addTask = () => {
    if (!newTitle.trim()) return;
    setTasks(prev => [...prev, {
      id: Date.now(),
      title: newTitle.trim(),
      subject: newSubject,
      date: newDate,
      completed: false,
      priority: newPriority,
    }]);
    setNewTitle('');
    setShowAdd(false);
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => t.date === selectedDate);
  const completedToday = tasks.filter(t => t.completed && t.date === selectedDate).length;
  const totalToday = filteredTasks.length;
  const progress = totalToday === 0 ? 0 : Math.round((completedToday / totalToday) * 100);

  const getPriorityColor = (p) => {
    if (p === 'High') return 'text-red-400 bg-red-500/10 border-red-500/20';
    if (p === 'Medium') return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-5xl mx-auto mt-16 mb-8 glass-card flex flex-col h-[calc(100vh-8rem)]">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg shadow-sky-500/20">📅</div>
            <div>
              <h3 className="text-white font-bold text-xl">Study Planner</h3>
              <p className="text-gray-400 text-sm">Organize your study schedule</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white flex items-center justify-center">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex gap-2 mb-4">
            <button onClick={() => setViewMode('list')} className={`px-4 py-1.5 rounded-lg text-sm ${viewMode === 'list' ? 'bg-indigo-500/20 text-indigo-400' : 'glass text-gray-400'}`}>List</button>
            <button onClick={() => setViewMode('calendar')} className={`px-4 py-1.5 rounded-lg text-sm ${viewMode === 'calendar' ? 'bg-indigo-500/20 text-indigo-400' : 'glass text-gray-400'}`}>Week</button>
          </div>

          {viewMode === 'calendar' && (
            <div className="glass-card p-4 mb-6">
              <div className="grid grid-cols-7 gap-2">
                {weekDates.map((date, idx) => {
                  const d = new Date(date);
                  const isToday = date === new Date().toISOString().split('T')[0];
                  const dayTasks = tasks.filter(t => t.date === date);
                  const dayComplete = dayTasks.filter(t => t.completed).length;
                  return (
                    <button
                      key={date}
                      onClick={() => setSelectedDate(date)}
                      className={`p-3 rounded-xl text-center transition-all ${selectedDate === date ? 'bg-indigo-500/20 border border-indigo-500/40' : 'glass hover:border-white/20'} ${isToday ? 'ring-1 ring-indigo-500/50' : ''}`}
                    >
                      <span className="text-xs text-gray-400 block mb-1">{WEEK_DAYS[idx]}</span>
                      <span className={`text-lg font-bold ${isToday ? 'text-indigo-400' : 'text-white'}`}>{d.getDate()}</span>
                      {dayTasks.length > 0 && (
                        <div className="mt-2 flex flex-col items-center gap-0.5">
                          <div className="w-full bg-white/10 rounded-full h-1.5">
                            <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${(dayComplete / dayTasks.length) * 100}%` }} />
                          </div>
                          <span className="text-[10px] text-gray-500">{dayComplete}/{dayTasks.length}</span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-white font-semibold">
                {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </h4>
              <p className="text-gray-500 text-xs">{completedToday}/{totalToday} completed ({progress}%)</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-32 bg-white/10 rounded-full h-2">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-indigo-400 font-bold text-sm">{progress}%</span>
            </div>
            <button onClick={() => setShowAdd(!showAdd)} className="glass-btn text-sm">+ Add Task</button>
          </div>

          {showAdd && (
            <div className="glass-card p-4 mb-6 space-y-3 animate-fade-in">
              <input
                type="text"
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addTask()}
                placeholder="Task title"
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500/50"
              />
              <div className="grid grid-cols-3 gap-2">
                <select value={newSubject} onChange={e => setNewSubject(e.target.value)} className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm">
                  {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English', 'History', 'General'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <input type="date" value={newDate} onChange={e => setNewDate(e.target.value)} className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm" />
                <select value={newPriority} onChange={e => setNewPriority(e.target.value)} className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm">
                  {['Low', 'Medium', 'High'].map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <button onClick={addTask} className="w-full glass-btn text-sm">Add to Planner</button>
            </div>
          )}

          <ul className="space-y-2">
            {filteredTasks.length === 0 ? (
              <li className="glass-panel p-6 text-center text-gray-500 text-sm">No tasks for this day. Add one!</li>
            ) : (
              filteredTasks.map(task => (
                <li key={task.id} className={`glass-panel p-3 flex items-center gap-3 transition-all ${task.completed ? 'opacity-60' : 'hover:border-indigo-500/20'}`}>
                  <button onClick={() => toggleTask(task.id)} className="flex-shrink-0">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${task.completed ? 'bg-indigo-500 border-indigo-500' : 'border-white/30'}`}>
                      {task.completed && <span className="text-white text-xs">✓</span>}
                    </div>
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-white'} truncate`}>{task.title}</p>
                    <p className="text-xs text-gray-500">{task.subject}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full border ${getPriorityColor(task.priority)}`}>{task.priority}</span>
                  <button onClick={() => deleteTask(task.id)} className="text-gray-500 hover:text-red-400 transition-colors">✕</button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
