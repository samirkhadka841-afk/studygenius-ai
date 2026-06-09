export default function CTA({ onGetStarted, onContact }) {
  return (
    <section id="cta" className="py-24 relative">
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-8 md:p-12 text-center border-indigo-500/30 shadow-2xl shadow-indigo-500/10">
          <div className="text-5xl mb-4">🚀</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Study Smarter?</h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">Join thousands of students already using StudyGenius AI to ace their studies. Start your free trial today — no credit card required.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={onGetStarted} className="glass-btn text-lg px-8 py-4">Get Started Free →</button>
            <button onClick={onContact} className="glass-btn-secondary text-lg px-8 py-4">Contact Us</button>
          </div>
          <p className="text-gray-500 text-xs mt-4">No credit card required • Cancel anytime • 30-day money-back guarantee</p>
        </div>
      </div>
    </section>
  );
}
