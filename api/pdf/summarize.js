export default async function handler(req, res) {
  const delay = (ms) => new Promise(r => setTimeout(r, ms));
  await delay(1200 + Math.random() * 800);
  
  return res.json({
    summary: `Document Summary:\n\nThis document discusses key academic concepts. The author presents thorough analysis supported by empirical evidence and references to established research.\n\nMain Arguments:\nThe central thesis argues that integrating modern tools with traditional methodologies yields better outcomes. Statistical data supports the primary hypotheses.\n\nMethodology: Mixed-methods approach with large sample size provides robust findings.\n\nConclusions:\nThe research demonstrates significant improvements in learning outcomes when AI-assisted tools are integrated into traditional curricula.`,
    keyPoints: [
      "Modern tools significantly improve learning outcomes",
      "Mixed-methods approach provides robust findings",
      "Educator training is essential for success",
      "Infrastructure investment yields positive ROI",
    ],
    wordCount: 247,
    readingTime: '2 min read'
  });
}