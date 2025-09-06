import { verifyToken } from '../../lib/auth';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import { OpenAI } from 'openai';
import { getOrCreateIndex } from '../../lib/pinecone';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const upload = multer({ storage: multer.memoryStorage() });

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Verify authentication
    const user = verifyToken(req);
    
    // Handle file upload
    upload.single('pdf')(req, res, async (err) => {
      if (err) {
        return res.status(400).json({ error: 'File upload failed' });
      }

      // Extract text from PDF
      const pdfText = await pdfParse(req.file.buffer);
      const text = pdfText.text;

      // Split text into chunks
      const chunks = splitTextIntoChunks(text, 1000);

      // Generate embeddings
      const embeddings = await Promise.all(
        chunks.map(async (chunk) => {
          const response = await openai.embeddings.create({
            model: 'text-embedding-ada-002',
            input: chunk,
          });
          return {
            text: chunk,
            embedding: response.data[0].embedding,
          };
        })
      );

      // Store in vector database
      const index = await getOrCreateIndex('pdf-qa');
      const vectors = embeddings.map((emb, i) => ({
        id: `${user.id}-${Date.now()}-${i}`,
        values: emb.embedding,
        metadata: { text: emb.text, userId: user.id },
      }));

      await index.upsert(vectors);

      res.status(200).json({ 
        message: 'PDF processed successfully',
        chunksProcessed: chunks.length 
      });
    });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
}

function splitTextIntoChunks(text, chunkSize) {
  const chunks = [];
  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push(text.slice(i, i + chunkSize));
  }
  return chunks;
}

export const config = {
  api: {
    bodyParser: false,
  },
};