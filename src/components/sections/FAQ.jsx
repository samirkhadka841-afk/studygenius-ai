import { useState } from 'react';

const FAQ_DATA = [
  { q: "How does the AI Homework Solver work?", a: "Our AI analyzes your question using advanced language models and comprehensive educational databases. It provides step-by-step explanations, not just answers, to help you truly understand the concepts behind each problem." },
  { q: "Is my data and study information secure?", a: "Absolutely. We use enterprise-grade encryption (256-bit SSL) to protect all your data. Your study materials, progress, and personal information are never shared with third parties. You can delete your account and all data at any time." },
  { q: "What subjects does StudyGenius AI cover?", a: "We cover all major academic subjects including Mathematics, Physics, Chemistry, Biology, English, Computer Science, History, Geography, and Economics. Our AI is continuously learning to add more subjects." },
  { q: "Can I use StudyGenius AI offline?", a: "The web app requires an internet connection for AI-powered features. However, your downloaded notes, saved flashcards, and synced study plans are available for offline review on supported devices." },
  { q: "How accurate is the PDF Summarizer?", a: "Our PDF Summarizer achieves 92-96% accuracy for academic documents. It captures main ideas, key arguments, and important details. We recommend reviewing critical portions for important assignments." },
  { q: "Can I cancel my subscription anytime?", a: "Yes, you can cancel your Pro or Elite subscription anytime. There are no long-term contracts, cancellation fees, or complicated processes. You'll continue to have access until your billing period ends." },
  { q: "Do you have a mobile app?", a: "Our platform is a fully responsive web application that works seamlessly on all devices — desktops, tablets, and mobile phones. You can access all features from any browser without installing anything." },
  { q: "How much does it cost?", a: "We offer a free plan to get started, Pro at $9/month (or $7.20/year), and Elite at $19/month (or $15.20/year). All paid plans come with a 30-day money-back guarantee." },
];

export default function FAQ({ onAuth, onContact }) {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="faq" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/5 to-transparent" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">Find answers to common questions about StudyGenius AI.</p>

        <div className="space-y-3">
          {FAQ_DATA.map((item, idx) => (
            <div key={idx} className="glass-card overflow-hidden transition-all duration-300">
              <button onClick={() => setOpenIdx(openIdx === idx ? null : idx)} className="w-full flex items-center justify-between p-5 text-left">
                <span className="text-white font-medium pr-4">{item.q}</span>
                <span className={`text-indigo-400 text-xl flex-shrink-0 transition-transform duration-300 ${openIdx === idx ? 'rotate-180' : ''}`}>▾</span>
              </button>
              <div className={`overflow-hidden transition-all duration-400 ${openIdx === idx ? 'max-h-40' : 'max-h-0'}`}>
                <div className="px-5 pb-5">
                  <p className="text-gray-400 text-sm leading-relaxed">{item.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 glass-card p-6">
          <p className="text-white font-medium mb-2">Still have questions?</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={onAuth} className="glass-btn-secondary text-sm">Sign Up Free</button>
            <button onClick={onContact} className="glass-btn text-sm">Contact Support</button>
          </div>
        </div>
      </div>
    </section>
  );
}
