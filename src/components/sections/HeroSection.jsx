import { useState, useEffect, useRef } from 'react';
import { Logo3D } from './Logo3D';

export default function HeroSection({ onGetStarted, onFeatureClick }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const handleMouse = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      setMousePos({
        x: (clientX / innerWidth - 0.5) * 30,
        y: (clientY / innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const handleExplore = (e) => {
    e.preventDefault();
    const el = document.getElementById('features');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="bg-grid-pattern absolute inset-0 opacity-40" />
        <div className="particles absolute inset-0">
          {Array.from({ length: 30 }).map((_, i) => {
            const top = Math.random() * 100;
            const left = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = 3 + Math.random() * 4;
            const size = 2 + Math.random() * 3;
            const opacity = 0.2 + Math.random() * 0.4;
            return (
              <span
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  top: `${top}%`,
                  left: `${left}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  opacity: `${opacity}`,
                  animation: `float ${duration}s ease-in-out ${delay}s infinite`,
                }}
              />
            );
          })}
        </div>
      </div>

      <div ref={heroRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-indigo-500/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span className="text-indigo-400 text-sm font-medium">EchoByte Technology — Future of Learning</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-tight">
              Learn Smarter with{' '}
              <span className="gradient-text relative inline-block">
                AI
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-indigo-500/30" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00026 6.99997C25.7509 2.49997 80.4989 -1.01254 198 3.49994" stroke="currentColor" strokeWidth="3"/></svg>
              </span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-xl">
              Harness the power of artificial intelligence to transform your education. From homework help to exam prep, StudyGenius AI is your all-in-one learning companion.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={onGetStarted} className="glass-btn flex items-center justify-center gap-2 text-base px-8 py-4">
                <span>Start Learning Free</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </button>
              <button onClick={handleExplore} className="glass-btn-secondary flex items-center justify-center gap-2 text-base px-8 py-4">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>Watch Demo</span>
              </button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-white">10K+</p>
                <p className="text-gray-500 text-sm">Active Students</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <p className="text-3xl font-bold text-white">500K+</p>
                <p className="text-gray-500 text-sm">Questions Solved</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <p className="text-3xl font-bold text-white">98%</p>
                <p className="text-gray-500 text-sm">Satisfaction</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center" style={{ perspective: '1000px' }}>
            <div
              className="relative w-80 h-80 md:w-96 md:h-96 preserve-3d"
              style={{
                transform: `rotateY(${mousePos.x * 1.2}deg) rotateX(${mousePos.y * -1.2}deg)`,
                transition: 'transform 0.1s ease-out',
              }}
            >
              <Logo3D />
            </div>
            <div className="absolute -bottom-10 -right-4 glass-card px-4 py-3 animate-float">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎓</span>
                <div>
                  <p className="text-white text-sm font-medium">AI Powered</p>
                  <p className="text-gray-400 text-xs">Smart Learning</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -left-4 glass-card px-4 py-3 animate-float-delayed">
              <div className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <div>
                  <p className="text-white text-sm font-medium">4.9 Rating</p>
                  <p className="text-gray-400 text-xs">Trusted by students</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
