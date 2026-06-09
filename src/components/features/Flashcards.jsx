import { useState, useCallback, useRef } from 'react';

const SUBJECTS = ['All', 'Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science', 'English', 'History', 'Geography'];

const INITIAL_DECKS = [
  { id: 1, subject: 'Physics', cards: [
    { front: "Snell's Law formula", back: "n₁ sin θ₁ = n₂ sin θ₂" },
    { front: "Second law of thermodynamics", back: "Entropy of an isolated system never decreases." },
  ]},
  { id: 2, subject: 'Biology', cards: [
    { front: "Mitochondria function", back: "Produces ATP through oxidative phosphorylation. Known as powerhouse of the cell." },
    { front: "DNA structure", back: "Double helix with antiparallel strands, held by hydrogen bonds. Sugar-phosphate backbone." },
  ]},
];

export default function Flashcards({ isOpen, onClose }) {
  const [decks, setDecks] = useState(INITIAL_DECKS);
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [newSubject, setNewSubject] = useState('');
  const [cardsInput, setCardsInput] = useState('');
  const [filter, setFilter] = useState('All');
  const [newCards, setNewCards] = useState([{ front: '', back: '' }]);
  const [generating, setGenerating] = useState(false);
  const [generatedTopic, setGeneratedTopic] = useState('');

  const filteredDecks = filter === 'All' ? decks : decks.filter(d => d.subject === filter);

  const currentCards = selectedDeck ? selectedDeck.cards : [];
  const totalCards = currentCards.length;

  const flipCard = useCallback(() => setIsFlipped(f => !f), []);

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex(i => (i + 1) % totalCards), 100);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex(i => (i - 1 + totalCards) % totalCards), 100);
  };

  const handleCreate = () => {
    if (!newSubject.trim()) return;
    const parsed = cardsInput.split('\n').filter(l => l.trim()).map(l => {
      const [front, ...rest] = l.split('|');
      return { front: front?.trim() || '', back: rest.join('|').trim() || '' };
    }).filter(c => c.front && c.back);

    if (parsed.length === 0) return;

    const newDeck = { id: Date.now(), subject: newSubject.trim(), cards: parsed };
    setDecks(prev => [...prev, newDeck]);
    setNewSubject('');
    setCardsInput('');
    setNewCards([{ front: '', back: '' }]);
    setShowCreate(false);
  };

  const addCardField = () => {
    setNewCards(prev => [...prev, { front: '', back: '' }]);
  };

  const updateNewCard = (idx, field, value) => {
    setNewCards(prev => prev.map((c, i) => i === idx ? { ...c, [field]: value } : c));
  };

  const generateFlashcards = async () => {
    if (!generatedTopic.trim()) return;
    setGenerating(true);
    try {
      const res = await fetch('/api/flashcards/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: generatedTopic }),
      });
      const data = await res.json();
      if (data.cards?.length) {
        const newDeck = { id: Date.now(), subject: data.subject || generatedTopic, cards: data.cards };
        setDecks(prev => [...prev, newDeck]);
        setGeneratedTopic('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  const deleteDeck = (id) => {
    setDecks(prev => prev.filter(d => d.id !== id));
    if (selectedDeck?.id === id) {
      setSelectedDeck(null);
      setCurrentIndex(0);
      setIsFlipped(false);
    }
  };

  const selectDeck = (deck) => {
    setSelectedDeck(deck);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-5xl mx-auto mt-16 mb-8 glass-card p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-2xl shadow-lg shadow-emerald-500/20">🃏</div>
            <div>
              <h3 className="text-white font-bold text-xl">Flashcard Generator</h3>
              <p className="text-gray-400 text-sm">Create or study AI-generated flashcards</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white flex items-center justify-center">✕</button>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {SUBJECTS.map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap transition-all ${filter === s ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : 'glass text-gray-400 hover:text-white'}`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-gray-400 font-medium text-sm">Decks ({filteredDecks.length})</h4>
              {!showCreate && (
                <button onClick={() => setShowCreate(true)} className="text-xs text-indigo-400 hover:text-indigo-300 glass px-3 py-1 rounded-lg">+ New</button>
              )}
            </div>

            {showCreate && (
              <div className="glass-card p-4 space-y-3 animate-fade-in">
                <input
                  type="text"
                  value={newSubject}
                  onChange={e => setNewSubject(e.target.value)}
                  placeholder="Deck subject name"
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-200 text-sm focus:outline-none focus:border-indigo-500/50"
                />
                <textarea
                  value={cardsInput}
                  onChange={e => setCardsInput(e.target.value)}
                  placeholder="Format: Front | Back (one per line)"
                  rows={4}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-200 text-sm focus:outline-none focus:border-indigo-500/50 resize-none"
                />
                <div className="flex gap-2">
                  <button onClick={handleCreate} className="flex-1 glass-btn text-sm">Create Deck</button>
                  <button onClick={() => setShowCreate(false)} className="glass-btn-secondary text-sm">Cancel</button>
                </div>
              </div>
            )}

            <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
              {filteredDecks.map(deck => (
                <div
                  key={deck.id}
                  onClick={() => selectDeck(deck)}
                  className={`p-4 rounded-xl cursor-pointer transition-all group ${selectedDeck?.id === deck.id ? 'bg-indigo-500/20 border border-indigo-500/30' : 'glass hover:border-white/20'}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium text-sm">{deck.subject}</p>
                      <p className="text-gray-500 text-xs">{deck.cards.length} cards</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteDeck(deck.id); }}
                      className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 text-sm transition-opacity"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
              {filteredDecks.length === 0 && <p className="text-gray-600 text-xs text-center py-4">No decks found. Create one!</p>}
            </div>

            <div className="glass-card p-4 space-y-2 animate-fade-in">
              <p className="text-gray-400 text-xs font-medium">✨ AI Generate Cards</p>
              <input
                type="text"
                value={generatedTopic}
                onChange={e => setGeneratedTopic(e.target.value)}
                placeholder="Topic (e.g., Physics Laws)"
                className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-200 text-sm focus:outline-none focus:border-indigo-500/50"
              />
              <button onClick={generateFlashcards} disabled={generating || !generatedTopic.trim()} className="w-full glass-btn text-sm disabled:opacity-50">
                {generating ? 'Generating...' : '✨ Generate with AI'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedDeck ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold">{selectedDeck.subject}</h4>
                    <p className="text-gray-400 text-sm">Card {currentIndex + 1} / {totalCards}</p>
                  </div>
                  <div className="flex gap-1.5">
                    {Array.from({ length: totalCards }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setCurrentIndex(i); setIsFlipped(false); }}
                        className={`w-3 h-3 rounded-full transition-all ${i === currentIndex ? 'bg-indigo-500 scale-125' : 'bg-white/20'}`}
                      />
                    ))}
                  </div>
                </div>

                {totalCards === 0 ? (
                  <div className="glass-panel p-10 text-center">
                    <p className="text-gray-400">No cards in this deck yet.</p>
                  </div>
                ) : (
                  <div onClick={flipCard} className="perspective-1000 cursor-pointer" style={{ minHeight: '300px' }}>
                    <div className="relative w-full h-72 preserve-3d transition-transform duration-500" style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
                      <div className="absolute inset-0 glass-card p-8 flex flex-col items-center justify-center backface-hidden rounded-3xl">
                        <span className="text-indigo-400 text-sm font-medium uppercase tracking-wider mb-3">Question</span>
                        <p className="text-white text-xl md:text-2xl font-semibold text-center">{currentCards[currentIndex]?.front}</p>
                        <p className="text-gray-500 text-xs mt-6">Click to flip</p>
                      </div>
                      <div className="absolute inset-0 glass-card p-8 flex flex-col items-center justify-center backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-indigo-900/30 to-purple-900/30">
                        <span className="text-emerald-400 text-sm font-medium uppercase tracking-wider mb-3">Answer</span>
                        <p className="text-white text-lg md:text-xl font-medium text-center">{currentCards[currentIndex]?.back}</p>
                      </div>
                    </div>
                  </div>
                )}

                {totalCards > 0 && (
                  <div className="flex items-center justify-center gap-3">
                    <button onClick={prevCard} className="glass-btn-secondary px-6 py-2.5 text-sm">← Previous</button>
                    <div className="flex gap-2">
                      <button onClick={() => setIsFlipped(false)} className={`text-xs px-3 py-1.5 rounded-lg ${!isFlipped ? 'bg-indigo-500/20 text-indigo-400' : 'glass text-gray-400'}`}>Question</button>
                      <button onClick={() => setIsFlipped(true)} className={`text-xs px-3 py-1.5 rounded-lg ${isFlipped ? 'bg-emerald-500/20 text-emerald-400' : 'glass text-gray-400'}`}>Answer</button>
                    </div>
                    <button onClick={nextCard} className="glass-btn px-6 py-2.5 text-sm">Next →</button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[50vh] text-center">
                <div className="text-5xl mb-3 animate-float">🃏</div>
                <p className="text-gray-400">Select a deck to start studying</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
