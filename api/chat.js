export default async function handler(req, res) {
  const delay = (ms) => new Promise(r => setTimeout(r, ms));
  await delay(600 + Math.random() * 1200);
  
  const { message, subject } = req.body || {};
  const topic = (message || '').toLowerCase();
  
  if (topic.includes('newton') || topic.includes('physics') || topic.includes('force')) {
    return res.json({
      reply: `Excellent physics question! Let me explain Newton's Laws:\n\n1st LAW (INERTIA): Objects resist changes in motion.\n• Car seat belts protect because your body stays in motion until stopped.\n\n2nd LAW: F = ma\n• More mass = more force needed to accelerate.\n\n3rd LAW: Action-Reaction\n• Rocket pushes down → rocket moves up.\n\nReal-world example: Airplane wings push air down → lift pushes plane up.`
    });
  }
  
  if (topic.includes('biology') || topic.includes('mitosis') || topic.includes('cell')) {
    return res.json({
      reply: `Great biology question!\n\nMITOSIS (Body Cells):\n• Produces 2 identical cells\n• Diploid → Diploid\n• Growth/repair\n\nMEIOSIS (Gametes):\n• Produces 4 unique cells\n• Diploid → Haploid\n• Sexual reproduction\n\nKey difference: Meiosis halves chromosome number!`
    });
  }
  
  if (topic.includes('math') || topic.includes('integral') || topic.includes('calculus')) {
    return res.json({
      reply: `For ∫2x dx:\nUsing power rule: x² + C\n\nStep-by-step:\n1. Add 1 to exponent: 2x¹ → x²\n2. Divide by new exponent: 2x²/2 = x²\n3. Add constant: + C\n\nAnswer: x² + C`
    });
  }
  
  return res.json({
    reply: "That's a great question! Let me break this down:\n\n1. Core concept: This relates to fundamental principles.\n2. Application: Real-world use cases include engineering and research.\n3. Summary: Understanding this builds toward advanced topics.\n\nWant me to create study notes or flashcards on this?"
  });
}