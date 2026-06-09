import { useState, useEffect, useRef } from 'react';

export default function SmartNotes({ isOpen, onClose }) {
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeNote, setActiveNote] = useState(null);
  const resultRef = useRef(null);

  const generateNotes = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setActiveNote(null);
    try {
      const res = await fetch('/api/notes/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      const newNote = {
        id: Date.now(),
        topic: topic.trim(),
        content: data.content || 'No notes generated.',
        bullets: data.bullets || [],
        date: new Date().toISOString(),
      };
      setNotes(prev => [newNote, ...prev]);
      setActiveNote(newNote.id);
      setTopic('');
    } catch (err) {
      setNotes(prev => [...prev, {
        id: Date.now(),
        topic: topic.trim(),
        content: 'Error generating notes. Please try again.',
        bullets: [],
        date: new Date().toISOString(),
      }]);
      setTopic('');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    activeNote && resultRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeNote]);

  const selectedNote = notes.find(n => n.id === activeNote);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl mx-auto mt-16 mb-8 glass-card flex flex-col h-[calc(100vh-8rem)]">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-2xl shadow-lg shadow-amber-500/20">📒</div>
            <div>
              <h3 className="text-white font-bold text-xl">Smart Notes Generator</h3>
              <p className="text-gray-400 text-sm">Transform any topic into structured notes</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white flex items-center justify-center">✕</button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          <div className="w-64 border-r border-white/10 p-4 hidden md:block">
            <h4 className="text-gray-400 text-sm font-medium mb-3">Saved Notes</h4>
            {notes.length === 0 ? (
              <p className="text-gray-600 text-xs">No notes yet. Start generating!</p>
            ) : (
              <ul className="space-y-2 max-h-[60vh] overflow-y-auto">
                {notes.map(note => (
                  <li
                    key={note.id}
                    onClick={() => { setActiveNote(note.id); resultRef.current?.scrollIntoView({ behavior: 'smooth' }); }}
                    className={`p-3 rounded-xl cursor-pointer transition-all ${activeNote === note.id ? 'bg-indigo-500/20 border border-indigo-500/30' : 'glass hover:border-white/20'}`}
                  >
                    <p className="text-white text-sm font-medium truncate">{note.topic}</p>
                    <p className="text-gray-500 text-xs mt-1">{new Date(note.date).toLocaleDateString()}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex-1 p-4 overflow-y-auto">
            <div className="mb-4 flex gap-2">
              <input
                type="text"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && generateNotes()}
                placeholder="Enter a topic (e.g., Photosynthesis, Python Loops...)"
                disabled={loading}
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 disabled:opacity-50 text-sm"
              />
              <button onClick={generateNotes} disabled={loading || !topic.trim()} className="glass-btn px-6 disabled:opacity-50">
                {loading ? 'Generating...' : 'Generate'}
              </button>
            </div>

            {selectedNote ? (
              <div ref={resultRef} className="space-y-4 animate-fade-in">
                <div className="glass-panel p-5">
                  <h4 className="text-white font-bold text-lg mb-2">{selectedNote.topic}</h4>
                  <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{selectedNote.content}</p>
                </div>
                {selectedNote.bullets.length > 0 && (
                  <div className="glass-panel p-5">
                    <h5 className="text-white font-medium mb-3">Key Points</h5>
                    <ul className="space-y-2">
                      {selectedNote.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <span className="text-indigo-400 mt-1">▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <p className="text-xs text-gray-600">{new Date(selectedNote.date).toLocaleString()}</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[50vh] text-center">
                <div className="text-5xl mb-3 animate-float">📝</div>
                <p className="text-gray-400">Enter a topic to generate smart, structured notes</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
