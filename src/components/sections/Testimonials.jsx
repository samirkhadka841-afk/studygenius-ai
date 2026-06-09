import { useState, useEffect, useRef } from 'react';

const TESTIMONIALS = [
  { id: 1, name: 'Priya Sharma', role: 'Medical Student', rating: 5, text: 'StudyGenius AI has transformed how I study medical subjects. The AI tutor explains complex topics like I\'m talking to a real professor. My grades improved from B to A+ in just one semester.', avatar: '👩‍⚕️', initials: 'PS' },
  { id: 2, name: 'Rahul Verma', role: 'Engineering Student', rating: 5, text: 'The PDF summarizer alone saved me 20+ hours each month reading research papers. Being able to quickly extract key insights is invaluable for my coursework.', avatar: '👨‍🏫', initials: 'RV' },
  { id: 3, name: 'Sneha Patel', role: 'High School Student', rating: 5, text: 'The flashcard generator and study planner are fantastic. I can create study materials in minutes that used to take hours. My memory retention has improved significantly.', avatar: '👩‍🎓', initials: 'SP' },
  { id: 4, name: 'Arjun Singh', role: 'UPSC Aspirant', rating: 5, text: 'The exam prep feature is excellent. The adaptive quizzes help me identify weak areas and focus my efforts effectively. Cleared my previous stage with distinction!', avatar: '🧑‍💼', initials: 'AS' },
  { id: 5, name: 'Ananya Iyer', role: 'International Student', rating: 5, text: 'Being able to ask follow-up questions until I understand is game-changing. The AI tutor is patient, clear, and available 24/7. Highly recommended!', avatar: '👩‍💻', initials: 'AI' },
  { id: 6, name: 'Vikram Joshi', role: 'Computer Science Student', rating: 5, text: 'The smart notes feature generates comprehensive study materials from any topic. Combined with the flashcards, it\'s the perfect study ecosystem for programming subjects.', avatar: '👨‍💻', initials: 'VJ' },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    if (autoPlay) {
      timerRef.current = setInterval(() => {
        setActive(prev => (prev + 1) % TESTIMONIALS.length);
      }, 5000);
    }
    return () => clearInterval(timerRef.current);
  }, [autoPlay]);

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Loved by Students</h2>
        <p className="section-subtitle">Join thousands of students who are already learning smarter with StudyGenius AI.</p>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl">
            <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${active * 100}%)` }}>
              {TESTIMONIALS.map(t => (
                <div key={t.id} className="w-full flex-shrink-0 px-2">
                  <div className="glass-card p-8 md:p-10 max-w-4xl mx-auto text-center">
                    <div className="text-5xl mb-6">{t.avatar}</div>
                    <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-6 italic">"{t.text}"</p>
                    <div className="flex items-center justify-center gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <span key={i} className="text-yellow-400 text-lg">⭐</span>
                      ))}
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg">{t.name}</p>
                      <p className="text-gray-400 text-sm">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button onClick={() => { setActive(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length); setAutoPlay(false); }} className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-btn flex items-center justify-center text-white hover:scale-110 transition-transform hidden md:flex">←</button>
          <button onClick={() => { setActive(prev => (prev + 1) % TESTIMONIALS.length); setAutoPlay(false); }} className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-btn flex items-center justify-center text-white hover:scale-110 transition-transform hidden md:flex">→</button>
        </div>

        <div className="flex items-center justify-center gap-3 mt-8">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => { setActive(idx); setAutoPlay(false); }}
              className={`rounded-full transition-all duration-300 ${active === idx ? 'w-8 h-3 bg-indigo-500' : 'w-3 h-3 bg-white/20 hover:bg-white/40'}`}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 mt-16">
          <span className="text-gray-500 text-sm font-medium">Trusted by students from</span>
          {['Stanford', 'MIT', 'Oxford', 'NUS', 'IIT', 'Cambridge'].map((u, i) => (
            <span key={i} className="text-gray-600 text-sm font-semibold">{u}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
