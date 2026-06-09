import { useState } from 'react';

const FEATURES_SHOWCASE = [
  { id: 'ai-chat', icon: '🤖', title: 'AI Homework Solver', desc: 'Get instant, step-by-step solutions', color: 'from-indigo-500 to-blue-600' },
  { id: 'pdf', icon: '📄', title: 'PDF Summarizer', desc: 'Extract key insights from documents', color: 'from-cyan-500 to-blue-600' },
  { id: 'notes', icon: '📝', title: 'Smart Notes', desc: 'Convert topics into structured notes', color: 'from-amber-500 to-orange-600' },
  { id: 'flashcards', icon: '🃏', title: 'Flashcards', desc: 'Memorize faster with smart cards', color: 'from-emerald-500 to-teal-600' },
  { id: 'planner', icon: '📅', title: 'Study Planner', desc: 'Organize and track your schedule', color: 'from-sky-500 to-indigo-600' },
  { id: 'exams', icon: '📝', title: 'Exam Prep', desc: 'Practice quizzes from any subject', color: 'from-rose-500 to-pink-600' },
];

export default function FeaturesShowcase({ onFeatureClick }) {
  const [selectedFeature, setSelectedFeature] = useState(FEATURES_SHOWCASE[0]);

  return (
    <section id="features-showcase" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Explore Every Feature</h2>
        <p className="section-subtitle">Discover how each tool can help you study smarter and faster.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1 space-y-3">
            {FEATURES_SHOWCASE.map(f => (
              <button
                key={f.id}
                onClick={() => setSelectedFeature(f)}
                className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ${selectedFeature.id === f.id ? 'glass-card border-indigo-500/40' : 'glass hover:border-white/20'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-2xl`}>{f.icon}</div>
                  <div>
                    <p className={`font-medium ${selectedFeature.id === f.id ? 'text-white' : 'text-gray-300'}`}>{f.title}</p>
                    <p className="text-gray-500 text-xs">{f.desc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2">
            <div className="glass-card p-8 animate-fade-in">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selectedFeature.color} flex items-center justify-center text-3xl shadow-2xl mb-6`}>{selectedFeature.icon}</div>
              <h3 className="text-white text-2xl font-bold mb-4">{selectedFeature.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">{selectedFeature.desc} Our AI is trained on millions of educational resources to provide accurate, helpful responses tailored to your learning style and level.</p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[1,2,3].map(i => (
                  <div key={i} className="glass p-4 text-center">
                    <span className="text-2xl block mb-1">✓</span>
                    <span className="text-gray-400 text-xs">Feature {i}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => onFeatureClick(selectedFeature.id)} className="glass-btn">Try {selectedFeature.title} Now →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
