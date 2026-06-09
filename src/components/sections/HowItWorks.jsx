import { useState } from 'react';

export default function HowItWorks() {
  const steps = [
    { num: '01', icon: '📝', title: 'Enter Your Question', desc: 'Type any homework question, topic, or concept you want to learn.' },
    { num: '02', icon: '🤖', title: 'AI Processes & Analyzes', desc: 'Our AI analyzes the question, searches relevant knowledge, and formulates a comprehensive answer.' },
    { num: '03', icon: '✨', title: 'Get Instant Results', desc: 'Receive detailed explanations, step-by-step solutions, and visual aids to help you understand.' },
    { num: '04', icon: '📈', title: 'Track & Improve', desc: 'Monitor your progress, identify patterns, and get personalized recommendations for faster learning.' },
  ];

  const [active, setActive] = useState(0);

  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">Four simple steps to transform how you study and learn.</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              onClick={() => setActive(idx)}
              className={`glass-card p-6 cursor-pointer transition-all duration-500 ${active === idx ? 'scale-105 border-indigo-500/40 shadow-xl shadow-indigo-500/10' : 'hover:border-white/20 hover:scale-[1.02]'}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-black gradient-text text-4xl">{step.num}</span>
                <span className="text-3xl">{step.icon}</span>
              </div>
              <h3 className="text-white font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              {idx < 3 && <div className="hidden md:block absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-20 text-indigo-400">→</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
