export default async function handler(req, res) {
  const delay = (ms) => new Promise(r => setTimeout(r, ms));
  await delay(200);
  
  return res.json({
    success: true,
    user: {
      name: req.body?.email?.split('@')[0] || 'User',
      email: req.body?.email || 'user@example.com'
    }
  });
}