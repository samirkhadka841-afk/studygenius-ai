import { useState, useEffect, useRef } from 'react';

const SAMPLE_QUESTIONS = [
  { id: 1, question: "Explain Newton's three laws of motion with real-world examples.", subject: "Physics", tags: ["mechanics", "fundamentals"], difficulty: "Medium" },
  { id: 2, question: "What is the difference between mitosis and meiosis?", subject: "Biology", tags: ["cell-division", "genetics"], difficulty: "Easy" },
  { id: 3, question: "Solve the differential equation: dy/dx = 3x² + 2x - 1", subject: "Mathematics", tags: ["calculus", "differential-equations"], difficulty: "Hard" },
  { id: 4, question: "Analyze the causes and effects of the Industrial Revolution.", subject: "History", tags: ["world-history", "economics"], difficulty: "Medium" },
];

function getMockReply(message) {
  const topic = (message || '').toLowerCase();
  if (topic.includes('integral') || topic.includes('calculus') || topic.includes('derivative') || topic.includes('math')) {
    return "For ∫2x dx: x² + C\n\nUsing power rule: ∫x^n = x^(n+1)/(n+1) + C\n\nStep-by-step:\n1. n=1, so add 1 to get 2\n2. Divide coefficient by new exponent: 2/2 = 1\n3. Add constant of integration: + C\n\nAnswer: x² + C";
  }
  if (topic.includes('mitosis') || topic.includes('meiosis') || topic.includes('cell') || topic.includes('biology')) {
    return "MITOSIS vs MEIOSIS:\n\nMITOSIS (Body Cells):\n• Produces 2 identical diploid cells\n• Growth and repair\n• 1 division cycle\n\nMEIOSIS (Gametes):\n• Produces 4 unique haploid cells\n• Sexual reproduction\n• 2 division cycles\n\nKey difference: Meiosis halves chromosome number!";
  }
  if (topic.includes('newton') || topic.includes('physics') || topic.includes('force') || topic.includes('law')) {
    return "Newton's Three Laws:\n\n1. First Law (Inertia): Objects resist changes in motion\n• Example: Seatbelt keeps you forward when car stops\n\n2. Second Law (F=ma): Force = mass × acceleration\n• More mass needs more force\n\n3. Third Law (Action-Reaction): Equal and opposite forces\n• Rocket pushes down → rocket moves up";
  }
  if (topic.includes('pdf') || topic.includes('summarize')) {
    return "Document Summary:\n\nKey insights extracted:\n• Main concepts identified\n• Important data highlighted\n• Actionable takeaways listed\n\nPDF summary feature available in full app!";
  }
  return "Great question! Let me break this down:\n\n1. Core concept: Understanding the fundamentals\n2. Practical application: Real-world use cases\n3. Key takeaway: The main insight\n\nWant me to create study notes or flashcards on this topic?";
}

export default function AIChat({ isOpen, onClose, onSwitch }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(scrollToBottom, [messages]);

  const handleSend = async (text = input) => {
    if (!text.trim() || loading) return;
    const userMsg = { role: 'user', content: text, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const reply = getMockReply(text);
      const aiMsg = { role: 'ai', content: reply, timestamp: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
    } catch {
      setMessages(prev => [...prev, { role: 'ai', content: 'Something went wrong. Please try again.', timestamp: Date.now() }]);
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
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">🎓</div>
            <div>
              <h3 className="text-white font-bold text-lg">StudyGenius AI Tutor</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-green-400">Online • Ready to help</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <select value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-sm">
              <option value="">All Subjects</option>
              <option value="Physics">Physics</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Biology">Biology</option>
              <option value="Computer Science">Computer Science</option>
            </select>
            <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white flex items-center justify-center">✕</button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-8">
              <div className="text-6xl mb-4 animate-float">🤖</div>
              <h4 className="text-white font-bold text-2xl mb-2">AI Study Assistant</h4>
              <p className="text-gray-400 mb-6 max-w-md">Ask anything about homework, concepts, or exam prep.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
                {SAMPLE_QUESTIONS.map(q => (
                  <button key={q.id} onClick={() => handleQuickQuestion(q)} className="text-left glass-card p-4 hover:border-indigo-500/40 transition-all">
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
                <div className={`max-w-[85%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-br-sm' : 'glass text-gray-200 rounded-bl-sm'}`}>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))
          )}
          {loading && <div className="flex justify-start"><div className="glass rounded-2xl p-4">Thinking...</div></div>}
          <div ref={messagesEndRef} />
        </div>
        <div className="p-4 border-t border-white/10">
          <div className="flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} placeholder="Type your question..." disabled={loading} className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 text-sm focus:outline-none" />
            <button onClick={() => handleSend()} disabled={loading || !input.trim()} className="glass-btn px-6 disabled:opacity-50">Send</button>
          </div>
          <p className="text-xs text-gray-600 mt-2">AI works offline - no server required!</p>
        </div>
      </div>
    </div>
  );
}