import { useState } from 'react';

const PLANS = [
  { name: 'Free', price: '$0', period: 'forever', desc: 'Perfect for trying out the platform', cta: 'Get Started', popular: false, features: ['5 AI queries/day', 'PDF Summaries (2/day)', 'Basic Flashcards', 'Study Planner', '5 quizzes/month', 'Community Support'] },
  { name: 'Pro', price: '$9', period: '/month', desc: 'For serious learners', cta: 'Start Free Trial', popular: true, features: ['Unlimited AI queries', 'Unlimited PDF Summaries', 'Advanced Flashcards', 'Smart Notes Generator', 'Unlimited quizzes', 'Priority Support', 'Progress Dashboard', 'Custom Study Plans'] },
  { name: 'Elite', price: '$19', period: '/month', desc: 'Maximum power', cta: 'Choose Elite', popular: false, features: ['Everything in Pro', 'AI Tutor Chat 24/7', 'Custom AI Models', 'Group Study (5 users)', '1-on-1 AI Sessions', 'API Access', 'Dedicated Support'] },
];

export default function Pricing({ onGetStarted }) {
  const [billing, setBilling] = useState('monthly');

  return (
    <section id="pricing" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/5 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Choose Your Plan</h2>
        <p className="section-subtitle">Start free, upgrade anytime. No hidden fees, cancel anytime.</p>

        <div className="flex items-center justify-center gap-3 mb-12">
          <button onClick={() => setBilling('monthly')} className={`px-5 py-2 rounded-xl text-sm font-medium ${billing === 'monthly' ? 'bg-white text-dark-950' : 'glass text-gray-400'}`}>Monthly</button>
          <button onClick={() => setBilling('yearly')} className={`px-5 py-2 rounded-xl text-sm font-medium flex items-center gap-2 ${billing === 'yearly' ? 'bg-white text-dark-950' : 'glass text-gray-400'}`}>
            Yearly <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">-20%</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-4 items-start">
          {PLANS.map((plan, idx) => (
            <div key={plan.name} className={`relative glass-card p-8 transition-all duration-500 hover:scale-[1.02] ${plan.popular ? 'border-indigo-500/50 shadow-2xl shadow-indigo-500/15 scale-105' : ''}`}>
              {plan.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">Most Popular</div>}
              <h3 className="text-white text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{plan.desc}</p>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-black text-white">{billing === 'yearly' && plan.name !== 'Free' ? (parseInt(plan.price) * 0.8) : plan.price}</span>
                <span className="text-gray-400 text-sm">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <svg className="w-5 h-5 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button onClick={onGetStarted} className={`w-full py-3 rounded-xl font-medium transition-all ${plan.popular ? 'glass-btn' : 'glass-btn-secondary'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 glass px-6 py-3 rounded-2xl">
            <span className="text-2xl">🛡️</span>
            <div className="text-left">
              <p className="text-white text-sm font-medium">30-Day Money-Back Guarantee</p>
              <p className="text-gray-500 text-xs">If you're not satisfied, get a full refund. No questions asked.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
