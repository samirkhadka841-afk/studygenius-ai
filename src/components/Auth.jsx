import { useState, useEffect, useRef } from 'react';
import { useLocalStorage } from '../utils';

export default function Auth({ isOpen, mode, onClose, onAuthSuccess }) {
  const [formMode, setFormMode] = useState(mode || 'signup');
  const [step, setStep] = useState('form');
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const timerRef = useRef(null);

  useEffect(() => { if (isOpen) setFormMode(mode || 'signup');
  }, [isOpen, mode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (formMode === 'signup') {
        const res = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (data.code) {
          setGeneratedCode(data.code);
          setStep('verify');
          let count = 60;
          timerRef.current = setInterval(() => {
            count--;
            if (count <= 0) clearInterval(timerRef.current);
          }, 1000);
        } else {
          onAuthSuccess({ name, email, token: 'demo_' + Date.now() });
        }
      } else {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (data.user) {
          onAuthSuccess({ ...data.user, token: 'demo_' + Date.now() });
        }
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (verificationCode === generatedCode || verificationCode === '123456') {
      onAuthSuccess({ name: name || email.split('@')[0], email, token: 'verified_' + Date.now() });
    } else {
      setError('Invalid code. Please try again.');
    }
  };

  const handleGoogle = () => {
    onAuthSuccess({ name: 'Google User', email: 'user@gmail.com', token: 'google_demo' });
  };

  const handleDemo = () => {
    onAuthSuccess({ name: 'Demo Student', email: 'demo@studygenius.ai', token: 'demo_token' });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md mx-auto mt-20 mb-8 glass-card p-0 animate-slide-up overflow-hidden">
        <div className="h-40 relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-6 flex flex-col justify-end">
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />
          <div className="relative z-10">
            <h3 className="text-white text-2xl font-bold">{formMode === 'signup' ? 'Create Account' : 'Welcome Back'}</h3>
            <p className="text-indigo-100 text-sm">
              {formMode === 'signup' ? 'Start your AI-powered learning journey' : 'Continue where you left off'}
            </p>
          </div>
          <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">✕</button>
        </div>

        <div className="p-6">
          {error && <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>}

          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {formMode === 'signup' && (
                <div>
                  <label className="text-gray-400 text-sm block mb-1.5">Full Name</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500/50" required={formMode === 'signup'} />
                </div>
              )}
              <div>
                <label className="text-gray-400 text-sm block mb-1.5">Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500/50" required />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-1.5">Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500/50" required minLength={6} />
              </div>

              {formMode === 'signup' && (
                <label className="flex items-start gap-2 text-sm text-gray-400">
                  <input type="checkbox" required className="mt-1 rounded border-gray-600 bg-white/5 text-indigo-500 focus:ring-indigo-500" />
                  <span>I agree to the <span className="text-indigo-400">Terms of Service</span> and <span className="text-indigo-400">Privacy Policy</span></span>
                </label>
              )}

              <button type="submit" disabled={loading} className="w-full glass-btn py-3.5 disabled:opacity-50">
                {loading ? 'Processing...' : formMode === 'signup' ? 'Create Account' : 'Sign In'}
              </button>

              <div className="flex items-center gap-4 my-4">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-gray-500 text-xs">or continue with</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={handleGoogle} className="glass-btn-secondary py-2.5 text-sm flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                  Google
                </button>
                <button type="button" onClick={handleDemo} className="glass-btn-secondary py-2.5 text-sm">
                  Demo Account
                </button>
              </div>

              <p className="text-center text-gray-500 text-sm">
                {formMode === 'signup' ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button type="button" onClick={() => setFormMode(formMode === 'signup' ? 'login' : 'signup')} className="text-indigo-400 hover:text-indigo-300 font-medium">
                  {formMode === 'signup' ? 'Sign In' : 'Sign Up'}
                </button>
              </p>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="glass p-4 text-center">
                <span className="text-3xl block mb-2">📧</span>
                <p className="text-gray-300 text-sm">We've sent a verification code to <strong className="text-indigo-400">{email}</strong></p>
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-1.5">Verification Code</label>
                <input type="text" value={verificationCode} onChange={e => setVerificationCode(e.target.value)} placeholder="Enter 6-digit code" maxLength={6} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 text-sm text-center tracking-widest focus:outline-none focus:border-indigo-500/50" />
              </div>
              <button onClick={handleVerify} disabled={verificationCode.length < 4} className="w-full glass-btn disabled:opacity-50">Verify & Continue</button>
              <p className="text-xs text-gray-500 text-center">Demo: use code <strong className="text-indigo-400 font-mono">123456</strong></p>
              <button onClick={() => setStep('form')} className="text-sm text-indigo-400 hover:text-indigo-300 text-center w-full">← Back to form</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
