import { verifyToken } from '../../lib/auth';
import { OpenAI } from 'openai';
import { getOrCreateIndex } from '../../lib/pinecone';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const user = verifyToken(req);
    const { question } = req.body;

    // Generate embedding for the question
    const questionEmbedding = await openai.embeddings.create({
      model: 'text-embedding-ada-002',
      input: question,
    });

    // Search for relevant chunks
    const index = await getOrCreateIndex('pdf-qa');
    const searchResponse = await index.query({
      vector: questionEmbedding.data[0].embedding,
      topK: 3,
      includeMetadata: true,
      filter: { userId: user.id },
    });

    // Combine relevant chunks
    const context = searchResponse.matches
      .map(match => match.metadata.text)
      .join('\n\n');

    // Generate answer using GPT
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that answers questions based on the provided context. If the answer is not in the context, say so.',
        },
        {
          role: 'user',
          content: `Context: ${context}\n\nQuestion: ${question}`,
        },
      ],
    });

    res.status(200).json({ 
      answer: completion.choices[0].message.content,
      sources: searchResponse.matches.length 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}