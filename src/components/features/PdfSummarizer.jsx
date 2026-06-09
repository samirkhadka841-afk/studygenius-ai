import { useState } from 'react';

export default function PdfSummarizer({ isOpen, onClose }) {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [keyPoints, setKeyPoints] = useState([]);
  const [wordCount, setWordCount] = useState(0);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (f) => {
    if (f && f.type === 'application/pdf') {
      setFile(f);
      setSummary('');
      setKeyPoints([]);
      setWordCount(0);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleSummarize = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('pdf', file);
      const res = await fetch('/api/pdf/summarize', { method: 'POST', body: fd });
      const data = await res.json();
      setSummary(data.summary || '');
      setKeyPoints(data.keyPoints || []);
      setWordCount(data.wordCount || 0);
    } catch (err) {
      setSummary('Error processing PDF. Please try again.');
      setKeyPoints([]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-3xl mx-auto mt-16 mb-8 glass-card p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/20">📄</div>
            <div>
              <h3 className="text-white font-bold text-xl">PDF Summarizer</h3>
              <p className="text-gray-400 text-sm">Extract key insights from any document</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white flex items-center justify-center">✕</button>
        </div>

        {!summary ? (
          <>
            <div
              onDragOver={e => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              onClick={() => document.getElementById('pdf-upload').click()}
              className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${dragActive ? 'border-indigo-400 bg-indigo-500/10' : 'border-white/10 hover:border-white/30'}`}
            >
              <input id="pdf-upload" type="file" accept=".pdf" className="hidden" onChange={e => handleFile(e.target.files[0])} />
              <div className="text-5xl mb-4">📑</div>
              <p className="text-gray-300 font-medium">Drop your PDF here or click to browse</p>
              <p className="text-gray-500 text-sm mt-1">Supports PDF files up to 50MB</p>
            </div>

            {file && (
              <div className="mt-4 glass p-3 flex items-center justify-between animate-fade-in">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📄</span>
                  <div>
                    <p className="text-white font-medium text-sm">{file.name}</p>
                    <p className="text-gray-500 text-xs">{(file.size / 1024 / 1024).toFixed(2)} MB • Ready to summarize</p>
                  </div>
                </div>
                <button onClick={() => setFile(null)} className="text-red-400 hover:text-red-300 text-sm">Remove</button>
              </div>
            )}

            <div className="flex gap-3 mt-4">
              <button onClick={handleSummarize} disabled={!file || loading} className="flex-1 glass-btn disabled:opacity-50">
                {loading ? 'Summarizing...' : 'Generate Summary'}
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h4 className="text-white font-semibold">Summary Results</h4>
              <div className="flex items-center gap-3">
                <span className="text-indigo-400 text-sm glass px-3 py-1 rounded-full">{wordCount}</span>
                <button onClick={() => { setSummary(''); setKeyPoints([]); }} className="text-sm text-red-400 hover:text-red-300 glass px-3 py-1 rounded-full">New PDF</button>
              </div>
            </div>

            <div className="glass-panel p-5">
              <h5 className="text-white font-medium mb-2 flex items-center gap-2">📝 <span>Document Summary</span></h5>
              <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{summary}</p>
            </div>

            {keyPoints.length > 0 && (
              <div className="glass-panel p-5">
                <h5 className="text-white font-medium mb-3 flex items-center gap-2">🎯 <span>Key Takeaways</span></h5>
                <ul className="space-y-2">
                  {keyPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-indigo-400 mt-1">▸</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={() => navigator.clipboard.writeText(summary)} className="flex-1 glass-btn-secondary text-sm">Copy Summary</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
