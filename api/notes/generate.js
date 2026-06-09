export default async function handler(req, res) {
  const delay = (ms) => new Promise(r => setTimeout(r, ms));
  await delay(800 + Math.random() * 500);
  
  const { topic } = req.body || {};
  const topicLower = (topic || '').toLowerCase();
  
  const notes = {
    content: `Comprehensive notes on "${topic}":\n\n1. FOUNDATION\nCore principles and definitions form the base for advanced understanding.\n\n2. KEY CONCEPTS\nMain ideas and theories that drive this subject area.\n\n3. APPLICATIONS\nReal-world use cases demonstrate practical relevance.\n\n4. PRACTICE\nRegular exercises reinforce core knowledge retention.`,
    bullets: [
      `Core concept: ${topic} forms foundational understanding`,
      `Application: Real-world usage in industry/research`,
      `Practice: Regular review improves retention significantly`,
    ]
  };
  
  return res.json(notes);
}