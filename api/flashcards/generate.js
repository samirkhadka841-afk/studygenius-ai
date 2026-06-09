export default async function handler(req, res) {
  const delay = (ms) => new Promise(r => setTimeout(r, ms));
  await delay(500 + Math.random() * 300);
  
  const { topic } = req.body || {};
  
  return res.json({
    subject: topic || 'General',
    cards: [
      { front: `Key term from ${topic || 'topic'}`, back: `Definition and explanation of the core concept.` },
      { front: `Formula for ${topic || 'concept'}`, back: `Mathematical representation or principle.` },
      { front: `Application of ${topic || 'topic'}`, back: `Real-world use cases and examples.` },
    ]
  });
}