export default async function handler(req, res) {
  const delay = (ms) => new Promise(r => setTimeout(r, ms));
  await delay(300);
  
  return res.json({
    success: true,
    code: '123456',
    message: 'Verification code sent',
    user: {
      name: req.body?.name || 'New User',
      email: req.body?.email || 'user@example.com'
    }
  });
}