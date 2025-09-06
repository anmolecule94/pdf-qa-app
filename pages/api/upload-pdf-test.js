// pages/api/upload-pdf-test.js - Upload without OpenAI for testing
import { verifyToken } from '../../lib/auth';
import multer from 'multer';
import pdfParse from 'pdf-parse';

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'), false);
    }
  }
});

function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
}

function splitTextIntoChunks(text, chunkSize = 1000) {
  const chunks = [];
  for (let i = 0; i < text.length; i += chunkSize) {
    const chunk = text.slice(i, i + chunkSize).trim();
    if (chunk.length > 0) {
      chunks.push(chunk);
    }
  }
  return chunks;
}

export default async function handler(req, res) {
  console.log('🧪 === TESTING UPLOAD WITHOUT OPENAI ===');
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    console.log('🔐 Testing authentication...');
    const user = verifyToken(req);
    console.log('✅ User authenticated:', user.id);

    console.log('📎 Running file upload middleware...');
    await runMiddleware(req, res, upload.single('pdf'));
    console.log('📎 File middleware completed');

    if (!req.file) {
      console.error('❌ No file received');
      return res.status(400).json({ error: 'No file uploaded' });
    }

    console.log('📄 File received:', {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size
    });

    console.log('🔍 Extracting text from PDF...');
    const pdfData = await pdfParse(req.file.buffer);
    const text = pdfData.text;

    if (!text || text.trim().length === 0) {
      console.error('❌ No text extracted from PDF');
      return res.status(400).json({ error: 'Could not extract text from PDF' });
    }

    console.log('✅ Text extracted, length:', text.length);
    console.log('First 200 characters:', text.substring(0, 200));

    const chunks = splitTextIntoChunks(text, 1000);
    console.log('📝 Text split into', chunks.length, 'chunks');

    // Simulate successful processing without OpenAI
    console.log('✅ PDF processing completed successfully (without OpenAI)');

    res.status(200).json({ 
      message: 'PDF processed successfully (test mode)',
      filename: req.file.originalname,
      textLength: text.length,
      chunksCreated: chunks.length,
      firstChunk: chunks[0]?.substring(0, 100) + '...',
      note: 'This is test mode - no embeddings were created'
    });

  } catch (error) {
    console.error('❌ Upload error:', error);
    res.status(500).json({ 
      error: error.message || 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
};