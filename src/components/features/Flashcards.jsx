import { useState } from 'react';

const INITIAL_DECKS = [{ id: 1, subject: 'Physics', cards: [{ front: "F=ma", back: "Force equals mass times acceleration" }, { front: "E=mc²", back: "Energy equals mass times speed of light squared" }] }];

export default function Flashcards({ isOpen, onClose }) {
  const [decks] = useState(INITIAL_DECKS);
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [newTopic, setNewTopic] = useState('');

  const generateFlashcards = (topic) => {
    const newDeck = {
      id: Date.now(),
      subject: topic || 'General',
      cards: [
        { front: `Key term from ${topic}`, back: "Core definition and meaning" },
        { front: `Formula for ${topic}`, back: "Mathematical representation" },
        { front: `Application of ${topic}`, back: "Real-world use cases" },
      ],
    };
    setSelectedDeck(newDeck);
    setNewTopic('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-5xl mx-auto mt-16 mb-8 glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white font-bold text-xl">Flashcard Generator</h3>
          <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white">✕</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-gray-400 mb-3">Decks</h4>
            <select onChange={e => setSelectedDeck(decks.find(d => d.id == e.target.value))} className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-200 mb-4">
              <option value="">Select a deck...</option>
              {decks.map(d => <option key={d.id} value={d.id}>{d.subject}</option>)}
            </select>
            <input value={newTopic} onChange={e => setNewTopic(e.target.value)} placeholder="Topic for AI cards" className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-200 mb-2" />
            <button onClick={() => generateFlashcards(newTopic)} className="w-full glass-btn">Generate Cards</button>
          </div>
          <div>
            {selectedDeck && (
              <div className="glass-panel p-6 text-center">
                <p className="text-gray-300 mb-4">{selectedDeck.cards[currentIndex]?.front}</p>
                <button onClick={() => setIsFlipped(!isFlipped)} className="glass-btn-secondary mb-4">Flip</button>
                {isFlipped && <p className="text-white">{selectedDeck.cards[currentIndex]?.back}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}