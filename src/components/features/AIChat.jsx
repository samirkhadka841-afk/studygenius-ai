import { useState, useEffect, useRef } from 'react';

const SAMPLE_QUESTIONS = [
  {
    id: 1,
    question: "Explain Newton's three laws of motion with real-world examples.",
    subject: "Physics",
    tags: ["mechanics", "fundamentals"],
    difficulty: "Medium",
  },
  {
    id: 2,
    question: "What is the difference between mitosis and meiosis?",
    subject: "Biology",
    tags: ["cell-division", "genetics"],
    difficulty: "Easy",
  },
  {
    id: 3,
    question: "Solve the differential equation: dy/dx = 3x² + 2x - 1",
    subject: "Mathematics",
    tags: ["calculus", "differential-equations"],
    difficulty: "Hard",
  },
  {
    id: 4,
    question: "Analyze the causes and effects of the Industrial Revolution.",
    subject: "History",
    tags: ["world-history", "economics"],
    difficulty: "Medium",
  },
];

export default function AIChat({ isOpen, onClose, onSwitch }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text = input) => {
    if (!text.trim() || loading) return;
    const userMsg = { role: 'user', content: text, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, subject: selectedSubject || 'General', history: messages }),
      });
      const data = await res.json();
      const aiMsg = { role: 'ai', content: data.reply || 'Sorry, I could not process that request.', timestamp: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      const aiMsg = { role: 'ai', content: 'Something went wrong. Please try again.', timestamp: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickQuestion = (q) => {
    setInput(q.question);
    handleSend(q.question);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl mx-auto mt-16 mb-8 glass-card flex flex-col h-[calc(100vh-8rem)]">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <span className="text-xl">🎓</span>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">StudyGenius AI Tutor</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-green-400">Online • Ready to help</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <select
              value={selectedSubject}
              onChange={e => setSelectedSubject(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-sm focus:outline-none focus:border-indigo-500/50"
            >
              <option value="">All Subjects</option>
              <option value="Physics">Physics</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Biology">Biology</option>
              <option value="Computer Science">Computer Science</option>
              <option value="English">English</option>
              <option value="History">History</option>
            </select>
            <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white flex items-center justify-center">✕</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-8">
              <div className="text-6xl mb-4 animate-float">🤖</div>
              <h4 className="text-white font-bold text-2xl mb-2">AI Study Assistant</h4>
              <p className="text-gray-400 mb-6 max-w-md">Ask anything about homework, concepts, or exam prep. I'll explain it step by step.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
                {SAMPLE_QUESTIONS.map(q => (
                  <button key={q.id} onClick={() => handleQuickQuestion(q)}
                    className="text-left glass-card p-4 hover:border-indigo-500/40 transition-all hover:scale-[1.02] active:scale-95">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400">{q.subject}</span>
                      <span className="text-xs text-gray-500">• {q.difficulty}</span>
                    </div>
                    <p className="text-sm text-gray-300 line-clamp-2">{q.question}</p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                <div className={`max-w-[85%] md:max-w-[70%] ${msg.role === 'user' ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white' : 'glass text-gray-200'} rounded-2xl px-4 py-3 ${msg.role === 'user' ? 'rounded-br-sm' : 'rounded-bl-sm'}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs opacity-70">{msg.role === 'user' ? 'You' : 'AI Tutor'}</span>
                    <span className="text-xs opacity-50">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))
          )}
          {loading && (
            <div className="flex justify-start animate-fade-in">
              <div className="glass rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-xs text-gray-500">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Type your question here..."
              disabled={loading}
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 disabled:opacity-50 text-sm"
            />
            <button onClick={() => handleSend()} disabled={loading || !input.trim()} className="glass-btn px-6 disabled:opacity-50 disabled:cursor-not-allowed">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
            </button>
          </div>
          <p className="text-xs text-gray-600 mt-2 text-center">AI may make mistakes. Verify important information.</p>
        </div>
      </div>
    </div>
  );
}

export { SAMPLE_QUESTIONS };
