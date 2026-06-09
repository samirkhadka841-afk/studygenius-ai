import { useState, useEffect, useRef } from 'react';
import { useLocalStorage, formatDate, isToday } from '../utils';

export default function ContactModal({ isOpen, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [messages, setMessages] = useLocalStorage('studygenius_contact_msgs', []);
  const [newMessage, setNewMessage] = useState('');
  const [activeTab, setActiveTab] = useState('form');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const ceo = {
    name: 'Samir Khadka',
    role: 'CEO & Founder, EchoByte Technology',
    email: 'samirkhadka841@gmail.com',
    phone: '+9810685894',
    whatsapp: 'https://wa.me/9810685894',
    instagram: 'https://www.instagram.com/samir_khadka99',
    facebook: 'https://www.facebook.com/samir.khadka.9469',
    bio: 'Passionate about making quality education accessible to everyone through AI. Building tools that empower students to learn smarter and achieve their dreams.',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    const msg = { id: Date.now(), ...form, date: new Date().toISOString(), read: false };
    setMessages(prev => [msg, ...prev]);
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const sendDirectMessage = async () => {
    if (!newMessage.trim()) return;
    const msg = { id: Date.now(), text: newMessage, from: 'user', date: new Date().toISOString() };
    setMessages(prev => [...prev, msg]);
    setNewMessage('');
    await new Promise(r => setTimeout(r, 1500));
    const responses = [
      "Thank you for reaching out! I'll get back to you shortly.",
      "Great question! Let me look into that and respond soon.",
      "Thanks for your message. I value your feedback and will review it soon.",
    ];
    const aiMsg = { id: Date.now(), text: responses[Math.floor(Math.random() * responses.length)], from: 'ceo', date: new Date().toISOString() };
    setMessages(prev => [...prev, aiMsg]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl mx-auto mt-16 mb-8 glass-card flex flex-col h-[calc(100vh-8rem)]">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h3 className="text-white font-bold text-xl">Get in Touch</h3>
          <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white flex items-center justify-center">✕</button>
        </div>

        <div className="flex gap-2 px-4 pt-4">
          {['Contact Form', 'Messages', 'CEO Info'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab.toLowerCase().replace(' ', ''))} className={`px-4 py-2 rounded-xl text-sm ${activeTab === tab.toLowerCase().replace(' ', '') ? 'bg-indigo-600 text-white' : 'glass text-gray-400'}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'contactform' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-white font-semibold mb-4">Send us a message</h4>
                {submitted ? (
                  <div className="glass-card p-6 text-center animate-fade-in">
                    <span className="text-4xl block mb-2">✅</span>
                    <h5 className="text-white font-medium mb-1">Message Sent!</h5>
                    <p className="text-gray-400 text-sm">We'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="text-gray-400 text-sm block mb-1.5">Full Name</label>
                      <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500/50" />
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm block mb-1.5">Email</label>
                      <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500/50" />
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm block mb-1.5">Subject</label>
                      <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm">
                        <option value="">Select topic</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Bug Report">Bug Report</option>
                        <option value="Feature Request">Feature Request</option>
                        <option value="Pricing">Pricing</option>
                        <option value="Partnership">Partnership</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm block mb-1.5">Message</label>
                      <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us what's on your mind..." rows={4} required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500/50 resize-none" />
                    </div>
                    <button type="submit" className="w-full glass-btn">Send Message</button>
                  </form>
                )}
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Quick Contact</h4>
                <div className="space-y-3">
                  {[
                    { label: 'Email', value: 'samirkhadka841@gmail.com', href: 'mailto:samirkhadka841@gmail.com', icon: '📧' },
                    { label: 'WhatsApp', value: '+9810685894', href: 'https://wa.me/9810685894', icon: '💬' },
                    { label: 'Instagram', value: '@samir_khadka99', href: 'https://www.instagram.com/samir_khadka99', icon: '📸' },
                    { label: 'Facebook', value: 'Samir Khadka', href: 'https://www.facebook.com/samir.khadka.9469', icon: '👤' },
                  ].map((contact, i) => (
                    <a key={i} href={contact.href} target="_blank" rel="noopener noreferrer" className="glass p-4 flex items-center gap-3 hover:border-indigo-500/30 transition-all">
                      <span className="text-2xl">{contact.icon}</span>
                      <div>
                        <p className="text-gray-500 text-xs">{contact.label}</p>
                        <p className="text-white font-medium text-sm">{contact.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="max-w-lg mx-auto">
              <div className="space-y-4 max-h-80 overflow-y-auto mb-4">
                {messages.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center">No messages yet. Say hello!</p>
                ) : (
                  messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                      <div className={`max-w-[80%] px-4 py-3 rounded-2xl ${msg.from === 'user' ? 'bg-indigo-600 text-white rounded-br-sm' : 'glass text-gray-200 rounded-bl-sm'}`}>
                        {msg.text && <p className="text-sm">{msg.text}</p>}
                        {msg.name && <p className="text-xs opacity-70 mb-1">From {msg.name} • {msg.subject}</p>}
                        <p className="text-xs opacity-50 mt-1">{new Date(msg.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>
              <div className="flex gap-2">
                <input type="text" value={newMessage} onChange={e => setNewMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendDirectMessage()} placeholder="Type a message..." disabled={!messages.length} className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500/50 disabled:opacity-50" />
                <button onClick={sendDirectMessage} disabled={!messages.length} className="glass-btn px-4 disabled:opacity-50">Send</button>
              </div>
            </div>
          )}

          {activeTab === 'ceoinfo' && (
            <div className="max-w-lg mx-auto">
              <div className="glass-card p-6 text-center animate-fade-in">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white mx-auto mb-4 shadow-lg shadow-indigo-500/30">SK</div>
                <h4 className="text-white text-xl font-bold">{ceo.name}</h4>
                <p className="text-indigo-400 text-sm mb-2">{ceo.role}</p>
                <p className="text-gray-400 text-sm mb-6">{ceo.bio}</p>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <a href={`mailto:${ceo.email}`} className="glass px-3 py-1.5 rounded-lg text-xs text-indigo-400 hover:text-indigo-300">📧 {ceo.email}</a>
                  <a href={`tel:${ceo.phone}`} className="glass px-3 py-1.5 rounded-lg text-xs text-green-400 hover:text-green-300">📞 {ceo.phone}</a>
                  <a href={ceo.whatsapp} target="_blank" rel="noopener noreferrer" className="glass px-3 py-1.5 rounded-lg text-xs text-gray-400 hover:text-white">💬 WhatsApp</a>
                </div>
                <div className="flex items-center justify-center gap-3 mt-4">
                  <a href={ceo.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:scale-110 transition-all">📸</a>
                  <a href={ceo.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:scale-110 transition-all">👤</a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
