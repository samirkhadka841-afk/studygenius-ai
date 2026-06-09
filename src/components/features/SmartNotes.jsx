import { useState, useRef, useEffect } from 'react';

export default function SmartNotes({ isOpen, onClose }) {
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState([]);
  const [activeNote, setActiveNote] = useState(null);
  const resultRef = useRef(null);

  const generateNotes = (topicText) => {
    const content = `Notes on "${topicText}":\n\nFOUNDATION:\nCore principles and definitions form the base for understanding.\n\nKEY CONCEPTS:\nMain ideas that drive practical application.\n\nAPPLICATIONS:\nReal-world use cases demonstrate relevance.`;
    const bullets = [
      `Fundamental concept: ${topicText} basics`,
      `Practical application: ${topicText} in real scenarios`,
      `Study tip: Link this to related topics`,
    ];
    const newNote = { id: Date.now(), topic: topicText, content, bullets, date: new Date().toISOString() };
    setNotes(prev => [newNote, ...prev]);
    setActiveNote(newNote.id);
    setTopic('');
  };

  useEffect(() => { activeNote && resultRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [activeNote]);

  const selectedNote = notes.find(n => n.id === activeNote);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl mx-auto mt-16 mb-8 glass-card flex flex-col h-[calc(100vh-8rem)]">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h3 className="text-white font-bold text-xl">Smart Notes Generator</h3>
          <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-4 flex gap-2">
            <input value={topic} onChange={e => setTopic(e.target.value)} onKeyDown={e => e.key === 'Enter' && generateNotes(topic)} placeholder="Enter topic..." className="flex-1 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-200" />
            <button onClick={() => generateNotes(topic)} disabled={!topic.trim()} className="glass-btn">Generate</button>
          </div>
          {selectedNote && (
            <div ref={resultRef} className="space-y-4 animate-fade-in">
              <div className="glass-panel p-5"><h4 className="text-white font-bold mb-2">{selectedNote.topic}</h4><p className="text-gray-300 text-sm whitespace-pre-wrap">{selectedNote.content}</p></div>
              <div className="glass-panel p-5"><h5 className="text-white font-medium mb-2">Key Points</h5><ul className="space-y-1 text-sm text-gray-300">{selectedNote.bullets.map((b, i) => <li key={i}>▸ {b}</li>)}</ul></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}