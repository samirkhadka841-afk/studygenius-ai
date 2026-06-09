import { useState, useCallback } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AIChat from './components/features/AIChat';
import PdfSummarizer from './components/features/PdfSummarizer';
import SmartNotes from './components/features/SmartNotes';
import Flashcards from './components/features/Flashcards';
import StudyPlanner from './components/features/StudyPlanner';
import ExamPrep from './components/features/ExamPrep';
import Dashboard from './components/features/Dashboard';
import Auth from './components/Auth';

export const FEATURES = {
  'ai-chat': { component: AIChat, title: 'AI Tutor Chat', desc: 'Get instant answers and explanations' },
  'pdf': { component: PdfSummarizer, title: 'PDF Summarizer', desc: 'Extract key insights from documents' },
  'notes': { component: SmartNotes, title: 'Smart Notes', desc: 'Generate structured study notes' },
  'flashcards': { component: Flashcards, title: 'Flashcards', desc: 'Create and study flashcards' },
  'planner': { component: StudyPlanner, title: 'Study Planner', desc: 'Organize your study schedule' },
  'exams': { component: ExamPrep, title: 'Exam Prep', desc: 'Practice with AI-generated quizzes' },
  'dashboard': { component: Dashboard, title: 'Dashboard', desc: 'Track your progress' },
};

export default function App() {
  const [currentFeature, setCurrentFeature] = useState(null);
  const [showDashboard, setShowDashboard] = useState(false);
  const [authModal, setAuthModal] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('studygenius_user')); } catch { return null; }
  });

  const openFeature = useCallback((key) => {
    setCurrentFeature(key);
    setMobileMenuOpen(false);
  }, []);

  const openDashboard = useCallback(() => {
    setShowDashboard(true);
    setCurrentFeature(null);
    setMobileMenuOpen(false);
  }, []);

  const handleAuthSuccess = useCallback((userData) => {
    setUser(userData);
    localStorage.setItem('studygenius_user', JSON.stringify(userData));
    setAuthModal(null);
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('studygenius_user');
    setShowDashboard(false);
  }, []);

  const FeatureComponent = currentFeature ? FEATURES[currentFeature]?.component : null;
  const featureTitle = currentFeature ? FEATURES[currentFeature]?.title : '';

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Navbar
        onNavigate={(type, mode) => setAuthModal({ type, mode })}
        currentPage=""
      />

      <main className="flex-1">
        <HeroSection
          onGetStarted={() => setAuthModal({ type: 'auth', mode: 'signup' })}
          onFeatureClick={(key) => openFeature(key)}
        />

        <section id="features">
          <FeaturesGrid onFeatureClick={openFeature} />
        </section>

        <section id="how-it-works">
          <HowItWorks />
        </section>

        <section id="features-showcase">
          <FeaturesShowcase onFeatureClick={openFeature} />
        </section>

        <section id="pricing">
          <Pricing onGetStarted={() => setAuthModal({ type: 'auth', mode: 'signup' })} />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="faq">
          <FAQ onAuth={() => setAuthModal({ type: 'auth', mode: 'signup' })} onContact={() => setContactOpen(true)} />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="cta">
          <CTA
            onGetStarted={() => setAuthModal({ type: 'auth', mode: 'signup' })}
            onContact={() => setContactOpen(true)}
          />
        </section>
      </main>

      <Footer onAuth={(type, mode) => setAuthModal({ type, mode })} />

      {FeatureComponent && (
        <FeatureComponent
          isOpen={!!currentFeature}
          onClose={() => setCurrentFeature(null)}
          onSwitch={openFeature}
          onOpenDashboard={openDashboard}
          user={user}
        />
      )}
      <Dashboard isOpen={showDashboard} onClose={() => setShowDashboard(false)} onOpenFeatures={openFeature} />
      <Auth
        isOpen={!!authModal}
        mode={authModal?.mode || 'signup'}
        onClose={() => setAuthModal(null)}
        onAuthSuccess={handleAuthSuccess}
      />
      {contactOpen && <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />}
    </div>
  );
}
