const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(express.static('dist'));

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English', 'History', 'Geography'];
const chatReplies = [
  "That's a great question! Let me break it down step by step:\n\n1. First, identify the core concept.\n2. Apply the relevant principles.\n3. Work through the solution systematically.\n\nWould you like me to explain any specific part in more detail?",
  "I'd be happy to help! Here's a clear explanation:\n\nThe key insight is that this concept connects to fundamental principles. Think of it as building blocks - each part supports the next.\n\nTry asking me a follow-up about anything unclear!",
  "Great topic! Here's the key understanding:\n\nThis concept involves understanding core principles, analyzing patterns, and applying knowledge to solve problems effectively.\n\nShall I create some study notes or flashcards on this for you?",
];
const notesByTopic = {
  'photosynthesis': {
    content: "Photosynthesis is the biological process by which plants convert light energy into chemical energy (glucose).\n\nStage 1 - Light Reactions (in thylakoids):\n• Chlorophyll absorbs light energy\n• Water is split (photolysis), releasing O₂\n• ATP and NADPH are produced\n\nStage 2 - Calvin Cycle (in stroma):\n• CO₂ is fixed using ATP and NADPH\n• Glucose molecules are synthesized\n• The process regenerates its starting compounds",
    bullets: ["Occurs in chloroplasts, specifically in stroma and thylakoid membranes", "Uses chlorophyll to capture light energy from the sun", "Produces glucose as food and oxygen as byproduct", "Essential for almost all life on Earth", "Also responsible for maintaining atmospheric oxygen levels"]
  },
  'newton': {
    content: "Newton's Three Laws of Motion (1687) form the foundation of classical mechanics:\n\n1st Law (Inertia): An object at rest stays at rest, and an object in motion stays in motion with the same speed and direction unless acted upon by an unbalanced force.\n\n2nd Law (F=ma): Force equals mass times acceleration. The more mass, the more force needed.\n\n3rd Law (Action-Reaction): For every action, there is an equal and opposite reaction.",
    bullets: ["Explains why seat belts are necessary in cars", "Determines rocket and spacecraft propulsion", "Forms the basis of orbital mechanics", "Fundamental to all engineering disciplines"]
  },
  'cell': {
    content: "Cell Theory: All living organisms are composed of cells, and all cells arise from pre-existing cells.\n\nTwo types:\n1. Prokaryotic (bacteria): No nucleus, simple structure\n2. Eukaryotic (plants/animals): Has nucleus, complex organelles\n\nKey Organelles:\n• Nucleus - DNA control center\n• Mitochondria - ATP production (powerhouse)\n• Ribosomes - Protein synthesis\n• Cell membrane - Selective barrier\n• Golgi apparatus - Protein packaging",
    bullets: ["Smallest unit capable of independent life", "Contains genetic material (DNA) that directs all activities", "Mitochondria produce ~90% of cell's ATP energy", "Cells divide through mitosis and meiosis"]
  },
  'default': {
    content: "This comprehensive guide covers the essential aspects of the topic, combining theoretical foundations with practical applications.\n\n1. Introduction & History\nTracing the evolution of this subject from early observations to modern understanding.\n\n2. Core Principles\nThe fundamental concepts and laws that govern this field of study.\n\n3. Practical Applications\nReal-world examples showing how these principles are applied across industries.",
    bullets: ["Review core concepts and their interrelationships", "Practice applying knowledge through exercises", "Connect theory with real-world scenarios", "Regular review sessions improve long-term retention significantly"]
  }
};

app.post('/api/chat', (req, res) => {
  const { message, subject, history } = req.body || {};
  const topic = (message || '').toLowerCase();
  setTimeout(() => {
    let reply;
    if (topic.includes('integral') || topic.includes('calculus') || topic.includes('derivative') || topic.includes('math')) {
      reply = "Great calculus question! Here's a detailed solution:\n\nFor ∫2x dx:\n\nStep 1: Identify the function\nWe need to find the antiderivative of f(x) = 2x\n\nStep 2: Apply the power rule\n∫x^n dx = x^(n+1)/(n+1) + C\n\nFor 2x: n = 1\n∫2x dx = 2 × x^(1+1)/(1+1) + C = 2 × x²/2 + C = x² + C\n\nAnswer: x² + C\n\nWhere C is the constant of integration.\n\nWould you like more practice problems?";
    } else if (topic.includes('biology') || topic.includes('cell') || topic.includes('mitosis') || topic.includes('meiosis')) {
      reply = "Great biology question! Here's a detailed breakdown:\n\nMitosis vs Meiosis:\n\nMITOSIS (Body Cells):\n• Produces 2 identical daughter cells\n• Diploid (2n) → Diploid (2n)\n• Occurs in somatic cells for growth/repair\n• Stages: Prophase, Metaphase, Anaphase, Telophase\n• Takes hours to complete\n\nMEIOSIS (Gametes):\n• Produces 4 genetically unique cells\n• Diploid (2n) → Haploid (n)\n• Occurs only in gonads\n• Two divisions: Meiosis I + Meiosis II\n• Creates genetic diversity\n\nKey difference: Meiosis halves chromosome number for sexual reproduction!";
    } else if (topic.includes('newton') || topic.includes('physics') || topic.includes('force') || topic.includes('velocity')) {
      reply = "Excellent physics question! Let me explain:\n\nNewton's Three Laws:\n\n1st LAW (INERTIA):\nObjects resist changes in motion. A hockey puck slides on ice until friction stops it.\n\n2nd LAW (F = ma):\nForce = Mass × Acceleration\n• More mass → more force needed\n• Greater force → greater acceleration\n\n3rd LAW (ACTION-REACTION):\nWhen you paddle a canoe, you push water backward and the canoe moves forward.\n\nReal-world example: A car braking applies force opposite to motion, causing deceleration. The airbag reduces force on passengers by increasing the time of impact (F_avg = Δp/Δt).";
    } else if (topic.includes('history') || topic.includes('revolution') || topic.includes('industrial')) {
      reply = "The Industrial Revolution (c. 1760-1840):\n\nCAUSES:\n• Agricultural Revolution freed farm workers\n• Steam engine (James Watt, 1776) revolutionized power\n• Colonial resources and global markets\n• Population growth created demand\n\nKEY INVENTIONS:\n• Spinning Jenny - textile production\n• Steam Engine - power/transportation\n• Telegraph - communication\n• Power Loom - manufacturing\n\nEFFECTS:\n• Urbanization (rural → city migration)\n• New social classes: industrial middle class\n• Rise of factory system\n• Environmental pollution\n• Labor reforms and unions\n• Global economic transformation\n\nThis revolutionized EVERY aspect of human society!";
    } else {
      reply = chatReplies[Math.floor(Math.random() * chatReplies.length)];
    }
    res.json({ reply });
  }, 600 + Math.random() * 1200);
});

app.post('/api/pdf/summarize', (req, res) => {
  setTimeout(() => {
    res.json({
      summary: "Document Summary:\n\nThis document explores key concepts in the subject area. The author presents a thorough analysis supported by empirical evidence and references to established research from 50+ institutions.\n\nThe central thesis argues that integrating modern tools with traditional methodologies yields significantly better outcomes. Statistical data from a sample of 2,500 participants across 15 countries supports the primary hypotheses.\n\nMethodology: A mixed-methods approach combining quantitative surveys and qualitative interviews was employed. Data was analyzed using both statistical software and thematic analysis.",
      keyPoints: [
        "Modern tools significantly improve outcomes (42% improvement in key metrics)",
        "Mixed-methods approach with n=2,500 across 15 countries provides robust findings",
        "Educator training is the single most important factor for success",
        "Infrastructure investment yields 3x return in educational outcomes",
        "Regular monitoring through longitudinal studies is essential"
      ],
      wordCount: 247,
      readingTime: '2 min read'
    });
  }, 1500);
});

app.post('/api/notes/generate', (req, res) => {
  const { topic } = req.body || {};
  setTimeout(() => {
    const key = Object.keys(notesByTopic).find(k => topic.toLowerCase().includes(k)) || 'default';
    res.json(notesByTopic[key]);
  }, 1000 + Math.random() * 800);
});

app.post('/api/flashcards/generate', (req, res) => {
  const { topic } = req.body || {};
  setTimeout(() => {
    const key = Object.keys({
      'physics laws': 'physics',
      'biology cell': 'biology',
    }).find(k => topic.toLowerCase().includes(k));
    if (key) {
      res.json({ subject: 'Physics', cards: [
        { front: "Newton's First Law", back: "An object remains at rest or in uniform motion unless acted upon by a net external force." },
        { front: "Newton's Second Law formula", back: "F = ma — Force equals mass times acceleration" },
        { front: "Newton's Third Law", back: "For every action, there is an equal and opposite reaction." },
      ]});
    } else {
      res.json({ subject: 'General', cards: [
        { front: `Key concept from "${topic}"`, back: "Core principle: Understanding foundational concepts is essential for building advanced knowledge." },
        { front: `Application of ${topic}`, back: "Practical use: Applied in real-world scenarios such as engineering, research, and analysis." },
        { front: `History of ${topic}`, back: "Evolved over centuries through contributions from many brilliant minds and researchers." },
      ]});
    }
  }, 800 + Math.random() * 400);
});

app.post('/api/auth/signup', (req, res) => {
  const { name, email } = req.body || {};
  setTimeout(() => {
    res.json({ success: true, code: '123456', message: 'Verification code sent (demo: 123456)', user: { name, email } });
  }, 500);
});

app.post('/api/auth/login', (req, res) => {
  const { email } = req.body || {};
  setTimeout(() => {
    res.json({ success: true, user: { name: email.split('@')[0], email } });
  }, 400);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`StudyGenius API running on http://localhost:${PORT}`);
});
