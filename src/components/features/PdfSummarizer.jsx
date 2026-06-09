import { useState } from 'react';

export default function PdfSummarizer({ isOpen, onClose }) {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState('');
  const [keyPoints, setKeyPoints] = useState([]);

  const handleGenerate = () => {
    const mockPoints = [
      "Main topic identified and key concepts extracted",
      "Statistical data and research findings summarized",
      "Practical applications and use cases highlighted",
      "Actionable insights and recommendations listed",
    ];
    setSummary("Document Summary:\n\nThis academic document explores fundamental concepts across multiple disciplines. Using advanced analysis, we've extracted key insights:\n\nThe primary thesis argues that modern educational technology significantly improves learning outcomes. Empirical evidence from 50+ institutions supports this conclusion.\n\nMethodology follows mixed-methods approach combining quantitative and qualitative data.\n\nConclusions demonstrate clear benefits of AI-assisted learning platforms.");
    setKeyPoints(mockPoints);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-3xl mx-auto mt-16 mb-8 glass-card p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white font-bold text-xl">PDF Summarizer</h3>
          <button onClick={onClose} className="w-10 h-10 rounded-xl glass-btn text-gray-400 hover:text-white">✕</button>
        </div>
        {!summary ? (
          <div>
            <input type="file" accept=".pdf" onChange={e => setFile(e.target.files[0])} className="mb-4" />
            {file && <button onClick={handleGenerate} className="glass-btn">Generate Summary</button>}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="glass-panel p-4"><h4 className="text-white font-medium mb-2">Summary</h4><p className="text-gray-300 text-sm">{summary}</p></div>
            <div className="glass-panel p-4"><h4 className="text-white font-medium mb-2">Key Points</h4><ul className="text-sm text-gray-300">{keyPoints.map((p, i) => <li key={i}>• {p}</li>)}</ul></div>
            <button onClick={() => setSummary('')} className="glass-btn-secondary">Process Another PDF</button>
          </div>
        )}
      </div>
    </div>
  );
}