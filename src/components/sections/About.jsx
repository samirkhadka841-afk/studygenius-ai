import { useState, useEffect } from 'react';
import { useCountUp } from '../utils';

export default function About() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useState(() => null);
  const ref = sectionRef[0];
  const setRef = sectionRef[1];

  const studentsCount = useCountUp(10000, 2000, visible);
  const questionsCount = useCountUp(500000, 2500, visible);
  const countriesCount = useCountUp(150, 1500, visible);
  const satisfactionCount = useCountUp(98, 1000, visible);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.2 });
    if (ref) observer.observe(ref);
    return () => observer.disconnect();
  }, [ref]);

  const stats = [
    { label: 'Active Students', value: `${studentsCount.toLocaleString()}+`, icon: '👨‍🎓' },
    { label: 'Questions Solved', value: `${Math.floor(questionsCount / 1000)}K+`, icon: '❓' },
    { label: 'Countries', value: `${countriesCount}+`, icon: '🌍' },
    { label: 'Satisfaction', value: `${satisfactionCount}%`, icon: '⭐' },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/5 to-transparent" />
      <div ref={setRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">About EchoByte Technology</h2>
        <p className="section-subtitle">We're a passionate team of educators and engineers building the future of personalized learning.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="space-y-4 text-gray-300">
              <p className="leading-relaxed">Founded in 2023 by <strong className="text-white">Samir Khadka</strong>, EchoByte Technology is on a mission to make quality education accessible to everyone through the power of artificial intelligence.</p>
              <p className="leading-relaxed">We believe every student deserves a personal tutor who's available 24/7, patient, and tailored to their learning style. StudyGenius AI combines cutting-edge LLMs with proven education methodologies to create an unmatched learning experience.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '🎯', title: 'Mission', desc: 'Make learning accessible to everyone worldwide' },
                { icon: '💡', title: 'Vision', desc: 'Empower every student with AI tools' },
                { icon: '🌍', title: 'Global', desc: 'Reaching 150+ countries and growing' },
                { icon: '🔒', title: 'Privacy', desc: 'Your data stays secure and private' },
              ].map((v, i) => (
                <div key={i} className="glass p-4 rounded-2xl">
                  <span className="text-2xl block mb-2">{v.icon}</span>
                  <h4 className="text-white font-semibold text-sm">{v.title}</h4>
                  <p className="text-gray-500 text-xs">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8">
            <h3 className="text-white text-2xl font-bold mb-2">Ready to Transform Your Learning?</h3>
            <p className="text-gray-400 mb-6">Join 10,000+ students already improving their grades with StudyGenius AI.</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-green-400 text-lg">✓</span>
                <span className="text-gray-300 text-sm">Step-by-step explanations for every answer</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-green-400 text-lg">✓</span>
                <span className="text-gray-300 text-sm">Upload any PDF for instant summaries</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-green-400 text-lg">✓</span>
                <span className="text-gray-300 text-sm">Generate unlimited smart notes and flashcards</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-green-400 text-lg">✓</span>
                <span className="text-gray-300 text-sm">AI-powered exam preparation and progress tracking</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="glass-card p-6 text-center" style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'backwards', animation: `slideUp 0.5s ease-out ${i * 100}ms both` }}>
              <span className="text-3xl block mb-2">{stat.icon}</span>
              <p className="text-white text-2xl font-bold gradient-text">{stat.value}</p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
