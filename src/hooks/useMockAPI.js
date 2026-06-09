import { useState, useEffect } from 'react';

export default function useMockAPI() {
  const [ready, setReady] = useState(false);
  
  const call = async (endpoint, data, delayMs = 800) => {
    await new Promise(r => setTimeout(r, delayMs + Math.random() * 500));
    
    if (endpoint === '/api/chat') {
      const topic = (data.message || '').toLowerCase();
      if (topic.includes('integral') || topic.includes('calculus') || topic.includes('derivative')) {
        return { reply: "For ∫2x dx: x² + C\n\nUsing power rule: ∫x^n = x^(n+1)/(n+1) + C" };
      }
      if (topic.includes('mitosis') || topic.includes('cell') || topic.includes('biology')) {
        return { reply: "MITOSIS: Body cells, 2 identical diploid cells.\nMEIOSIS: Gametes, 4 unique haploid cells.\nKey: Meiosis halves chromosome number!" };
      }
      if (topic.includes('newton') || topic.includes('physics') || topic.includes('force')) {
        return { reply: "Newton's Laws:\n1. Inertia: Objects resist motion change.\n2. F=ma: More mass = more force.\n3. Action-Reaction: Equal/opposite forces." };
      }
      return { reply: "Great question! Let me break it down step by step.\n\n1. Core concept\n2. Practical application\n3. Key takeaway\n\nAsk follow-ups for details!" };
    }
    
    if (endpoint === '/api/pdf/summarize') {
      return {
        summary: "Document Summary:\n\nKey insights extracted with AI analysis.\nResearch-backed methodology confirms strong learning outcomes.",
        keyPoints: ["Main finding 1", "Main finding 2", "Main finding 3"],
        wordCount: 247,
      };
    }
    
    if (endpoint === '/api/notes/generate') {
      return {
        content: `Notes on "${data.topic}":\n\nFoundation: Basic principles.\nApplications: Real-world use.`,
        bullets: ["Key point 1", "Key point 2"],
      };
    }
    
    if (endpoint === '/api/flashcards/generate') {
      return {
        subject: data.topic,
        cards: [
          { front: "Term", back: "Definition" },
          { front: "Concept", back: "Explanation" },
        ],
      };
    }
    
    return { success: true };
  };
  
  return { call };
}
