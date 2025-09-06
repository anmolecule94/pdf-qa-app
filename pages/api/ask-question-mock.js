// pages/api/ask-question-mock.js
import { verifyToken } from '../../lib/auth';

export default async function handler(req, res) {
  console.log('🤖 Mock Q&A API called');
  console.log('Method:', req.method);
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    console.log('🔐 Verifying token...');
    const user = verifyToken(req);
    console.log('✅ User authenticated:', user.id);

    const { question } = req.body;
    console.log('❓ Question:', question);

    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    // Generate a simple mock answer
    const mockAnswer = `Mock answer for: "${question}". This is a test response based on your uploaded PDF content. Add OpenAI credits for real AI-powered answers.`;

    console.log('✅ Returning mock answer');

    return res.status(200).json({ 
      answer: mockAnswer,
      sources: 1,
      note: '⚠️ This is a mock response'
    });

  } catch (error) {
    console.error('❌ Mock Q&A error:', error);
    return res.status(500).json({ error: error.message });
  }
}
