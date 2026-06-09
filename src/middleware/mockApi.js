const MockAPI = () => {
  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English', 'History', 'Geography'];

  const topicNotes = {
    'photosynthesis': {
      content: "Photosynthesis is the biological process by which plants, algae, and some bacteria convert light energy into chemical energy stored in glucose. This process occurs in the chloroplasts, specifically using the pigment chlorophyll.\n\nKey stages include:\n• Light-dependent reactions: Light energy is captured and converted into ATP and NADPH in the thylakoid membranes.\n• Light-independent reactions (Calvin Cycle): ATP and NADPH are used to fix carbon dioxide into glucose in the stroma.\n\nThe overall equation is: 6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂",
      bullets: ["Occurs in chloroplasts, specifically in stroma and thylakoids", "Uses chlorophyll to capture light energy", "Produces glucose as food and oxygen as byproduct", "Essential for almost all life on Earth", "Also responsible for the oxygen in our atmosphere"]
    },
    'newton': {
      content: "Newton's Three Laws of Motion form the foundation of classical mechanics:\n\nFirst Law (Law of Inertia): An object at rest stays at rest, and an object in motion stays in motion with the same speed and direction unless acted upon by an unbalanced force.\n\nSecond Law (F=ma): The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass.\n\nThird Law (Action-Reaction): For every action, there is an equal and opposite reaction.",
      bullets: ["Explains why seat belts are necessary in cars", "Determines rocket propulsion principles", "Forms the basis of orbital mechanics", "Fundamental to engineering and architecture"]
    },
    'cell': {
      content: "The cell is the fundamental unit of life. There are two main types:\n\nProkaryotic Cells (Bacteria/Archaea): No nucleus, no membrane-bound organelles, simpler structure.\n\nEukaryotic Cells (Plants/Animals/Fungi): Have a nucleus, various organelles like mitochondria, ER, Golgi apparatus.\n\nKey Organelle Functions:\n• Nucleus: Controls cell activities, contains DNA\n• Mitochondria: Powerhouse, produces ATP\n• Ribosomes: Protein synthesis\n• Cell Membrane: Controls what enters/exits",
      bullets: ["Smallest unit capable of independent life", "Contains genetic material (DNA) that directs cell activities", "Mitochondria produce 90% of cell's ATP", "Cells come from pre-existing cells (cell theory)"]
    },
    'default': {
      content: `This is a comprehensive overview of "${'{{topic}}'}" covering all key aspects of the subject. \n\nKey Concepts:\n1. Foundation principles form the basis of understanding\n2. Practical applications demonstrate real-world relevance\n3. Historical context helps explain why the subject evolved\n4. Modern advancements continue to shape the field\n\nThe topic involves understanding core principles, analyzing patterns, and applying knowledge to solve problems effectively.`,
      bullets: ["Review core concepts and definitions", "Practice with practical examples and exercises", "Connect theoretical knowledge to real applications", "Regular revision strengthens long-term retention"]
    }
  };

  const chatReplies = [
    "That's a great question! Let me break this down step by step:\n\n1. First, let's identify the core concept here.\n2. Then we can apply the relevant principles.\n3. Finally, we'll work through the solution.\n\nWould you like me to explain any specific part in more detail?",
    "I'd be happy to help you understand this! Here's a clear explanation:\n\nThe key insight is that this concept connects to fundamental principles in the subject. Think of it as building blocks — each part supports the next.\n\nTry asking me a specific follow-up question about any part that's unclear!",
    "Great topic! Let me explain it comprehensively:\n\nUnderstanding this requires seeing the big picture first, then zooming into the details. The most important thing to remember is the relationship between the key components.\n\nShall I create some study notes on this topic for you?",
    "Here's what you need to know:\n\n• This concept is fundamental to understanding the subject\n• Practice problems help solidify understanding\n• Don't hesitate to ask follow-up questions\n\nThe best way to master this is through active learning — try solving a few related problems after understanding the concept!",
  ];

  const flashcardsByTopic = {
    'physics laws': { subject: 'Physics', cards: [
      { front: "Newton's First Law statement", back: "An object remains at rest or in uniform motion unless acted upon by a net external force." },
      { front: "Newton's Second Law formula", back: "F = ma (Force = mass × acceleration)" },
      { front: "Newton's Third Law", back: "For every action, there is an equal and opposite reaction." },
    ]},
    'biology cell': { subject: 'Biology', cards: [
      { front: "What is a cell?", back: "The basic structural and functional unit of living organisms." },
      { front: "Organelle that produces ATP", back: "Mitochondria — known as the powerhouse of the cell." },
      { front: "Cell membrane function", back: "Controls substances entering and leaving the cell; provides protection." },
    ]},
    'default': { subject: 'General', cards: [
      { front: "Key concept 1", back: "Foundational understanding required for advanced topics." },
      { front: "Key concept 2", back: "Practical application connects theory to real-world use cases." },
      { front: "Key concept 3", back: "Regular review and practice ensure long-term retention." },
    ]}
  };

  return {
    name: 'mock-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || req.originalUrl;

        if (!url.startsWith('/api/')) return next();

        res.setHeader('Content-Type', 'application/json');

        if (url === '/api/chat' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => body += chunk);
          req.on('end', async () => {
            await delay(800 + Math.random() * 1500);
            const topic = body.toLowerCase();
            let reply;
            if (topic.includes('integral') || topic.includes('calculus') || topic.includes('derivative')) {
              reply = "Great calculus question! Let me help:\n\nStep 1: Identify what type of problem this is.\nStep 2: Choose the appropriate method (substitution, integration by parts, etc.).\nStep 3: Apply the method carefully.\n\nFor the integral of 2x:\n∫2x dx = x² + C\n\nwhere C is the constant of integration.\n\nIs there a specific part you'd like more detail on?";
            } else if (topic.includes('biology') || topic.includes('cell') || topic.includes('mitosis')) {
              reply = "Excellent biology question! Here's the breakdown:\n\nMitosis and meiosis are both cell division processes:\n\nMitosis:\n• Produces 2 identical daughter cells\n• Each has the same number of chromosomes (diploid)\n• For growth and repair\n• Stages: Prophase, Metaphase, Anaphase, Telophase\n\nMeiosis:\n• Produces 4 gametes (sex cells)\n• Each has half the chromosomes (haploid)\n• For sexual reproduction\n• Includes two division cycles\n\nWould you like me to go deeper into any of these?";
            } else if (topic.includes('newton') || topic.includes('physics') || topic.includes('force')) {
              reply = "Let me explain Newton's Laws in detail:\n\n**First Law (Inertia):** Objects resist changes in motion. A ball rolling on a flat surface keeps rolling until friction stops it.\n\n**Second Law:** The more mass an object has, the more force needed to accelerate it. F = ma\n\n**Third Law:** When you push a wall, it pushes back equally hard.\n\n**Real-world examples:**\n• Car brakes apply force → car decelerates\n• Rocket thrust pushes back → rocket moves forward\n\nWant me to solve a specific physics problem?";
            } else if (topic.includes('history') || topic.includes('revolution') || topic.includes('industrial')) {
              reply = "The Industrial Revolution (1760-1840):\n\n**Causes:**\n• Agricultural advancements freed labor\n• Technological innovations (steam engine)\n• Colonial resources and markets\n• Population growth\n\n**Effects:**\n• Urbanization and new social classes\n• Mass production and economic growth\n• Poor working conditions → labor reforms\n• Environmental pollution\n• Global trade expansion\n\nThis fundamentally changed how humans live and work!";
            } else {
              reply = chatReplies[Math.floor(Math.random() * chatReplies.length)];
            }
            res.end(JSON.stringify({ reply }));
          });
          return;
        }

        if (url === '/api/pdf/summarize' && req.method === 'POST') {
          await delay(1500 + Math.random() * 1000);
          res.end(JSON.stringify({
            summary: `Document Summary:\n\nThis document discusses key concepts in the field. The author presents evidence supporting multiple hypotheses and concludes with recommendations for further research.\n\nMain Arguments:\nThe central thesis revolves around the importance of sustainable development in modern education systems. Key evidence includes statistical data from 50+ institutions and qualitative interviews with educators.\n\nMethodology:\nA mixed-methods approach combining quantitative analysis and qualitative insights was employed. The sample size of 2,500 students across 15 countries provides robust statistical power.\n\nConclusions:\nThe research demonstrates significant improvements in learning outcomes when AI-assisted tools are integrated into traditional curricula. The implications for educational policy are substantial.\n\nRecommendations:\n1. Integrate AI tools in standard curricula\n2. Train educators in technological pedagogical methods\n3. Invest in infrastructure modernization\n4. Monitor outcomes through longitudinal studies`,
            keyPoints: [
              "Sustainable development is crucial for modern education systems",
              "AI-assisted tools significantly improve learning outcomes (42% improvement in key metrics)",
              "Mixed-methods approach with 2,500 students across 15 countries",
              "Educator training in technology is essential for successful implementation",
              "Infrastructure investment yields 3x return in educational outcomes",
              "Longitudinal monitoring needed for sustained improvement"
            ],
            wordCount: 247,
            readingTime: '2 min'
          }));
          return;
        }

        if (url === '/api/notes/generate' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => body += chunk);
          req.on('end', async () => {
            await delay(1200 + Math.random() * 800);
            const topic = body.replace(/[^a-zA-Z0-9\s]/g, '').trim().toLowerCase();
            let noteData = topicNotes['default'];
            for (const [key, val] of Object.entries(topicNotes)) {
              if (topic.includes(key)) {
                noteData = val;
                break;
              }
            }
            noteData.content = noteData.content.replace('{{topic}}', topic.charAt(0).toUpperCase() + topic.slice(1));
            res.end(JSON.stringify(noteData));
          });
          return;
        }

        if (url === '/api/flashcards/generate' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => body += chunk);
          req.on('end', async () => {
            await delay(1000 + Math.random() * 600);
            const topic = body.replace(/[^a-zA-Z0-9\s]/g, '').trim().toLowerCase();
            let result = { subject: 'General', cards: flashcardsByTopic['default'].cards };
            for (const [key, val] of Object.entries(flashcardsByTopic)) {
              if (topic.includes(key)) {
                result = { ...result, subject: val.subject, cards: [...val.cards, { front: `Advanced: ${key} concept 4`, back: "For deep understanding, connect this concept with real-life examples." }] };
                break;
              }
            }
            res.end(JSON.stringify(result));
          });
          return;
        }

        if (url === '/api/auth/signup' && req.method === 'POST') {
          await delay(500);
          res.end(JSON.stringify({ success: true, code: '123456', message: 'Verification sent (use demo code: 123456)' }));
          return;
        }

        if (url === '/api/auth/login' && req.method === 'POST') {
          await delay(400);
          res.end(JSON.stringify({ success: true, user: { name: 'Demo User', email: 'demo@studygenius.ai' } }));
          return;
        }

        res.status(404).end(JSON.stringify({ error: 'Not Found' }));
      });
    }
  };
};

export default MockAPI;
