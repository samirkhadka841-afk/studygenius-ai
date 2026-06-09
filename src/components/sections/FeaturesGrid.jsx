import { useState } from 'react';

const FEATURES_DATA = [
  { id: 'ai-chat', icon: '🤖', title: 'AI Homework Solver', desc: 'Get step-by-step solutions and explanations for any homework problem. Our AI understands context and teaches concepts.' },
  { id: 'pdf', icon: '📄', title: 'PDF Summarizer', desc: 'Upload any PDF and get concise summaries, key points, and highlights in seconds from research papers, textbooks, and more.' },
  { id: 'notes', icon: '📝', title: 'Smart Notes Generator', desc: 'Turn any topic into comprehensive, well-structured notes with headings, bullet points, and examples for easy revision.' },
  { id: 'flashcards', icon: '🃏', title: 'Flashcard Generator', desc: 'AI creates customized flashcards for any subject. Spaced repetition helps you memorize and recall faster.' },
  { id: 'planner', icon: '📅', title: 'Study Planner', desc: 'Plan your study sessions, set reminders, and track completion. Visualize your week and stay on top of deadlines.' },
  { id: 'exams', icon: '📝', title: 'Exam Preparation', desc: 'Practice with AI-generated quizzes across subjects. Track performance, identify weak areas, and boost confidence.' },
  { id: 'dashboard', icon: '📊', title: 'Progress Dashboard', desc: 'Monitor study hours, streaks, scores, and achievements with beautiful analytics and insights to stay motivated.' },
  { id: 'ai-chat2', icon: '🎓', title: 'AI Tutor Chat', desc: '24/7 intelligent tutoring across all subjects. Ask follow-up questions, request examples, and master any topic.' },
];

export default function FeaturesGrid({ onFeatureClick }) {
  const [hoveredId, setHoveredId] = useState(null);

  const handleClick = (id) => {
    onFeatureClick?.(id);
  };

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/5 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Powerful AI Features</h2>
        <p className="section-subtitle">Everything you need to ace your studies, powered by cutting-edge artificial intelligence.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES_DATA.map((feature, idx) => (
            <button
              key={feature.id + idx}
              onClick={() => handleClick(feature.id)}
              onMouseEnter={() => setHoveredId(feature.id + idx)}
              onMouseLeave={() => setHoveredId(null)}
              className="group text-left glass-card p-6 transition-all duration-500 hover:scale-[1.03] hover:border-indigo-500/40 hover:shadow-2xl hover:shadow-indigo-500/10"
              style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'backwards', animation: `slideUp 0.5s ease-out ${idx * 80}ms both` }}
            >
              <div className="text-4xl mb-4 transition-transform duration-500 group-hover:scale-110">{feature.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-indigo-400 transition-colors">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              <div className="mt-4 flex items-center gap-1 text-indigo-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Try now</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
