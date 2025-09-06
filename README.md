# PDF Q&A App

A Next.js application that allows users to upload PDF files and ask questions about their content using OpenAI's API and vector embeddings for intelligent document analysis.

## 🌟 Features

- **PDF Upload & Processing**: Extract text from PDF files and generate vector embeddings
- **Intelligent Q&A**: Ask questions about uploaded PDFs using RAG (Retrieval Augmented Generation)
- **Vector Search**: Find relevant content chunks using Pinecone vector database
- **Protected API Routes**: Secure endpoints with token-based authentication
- **Responsive UI**: Clean, modern interface with real-time feedback
- **Error Handling**: Comprehensive error handling with user-friendly messages

## 🏗️ Architecture

### Backend API Routes
- **`/api/upload-pdf`**: Handles PDF upload, text extraction, embedding generation, and vector storage
- **`/api/ask-question`**: Processes questions, performs vector search, and generates AI answers
- **Authentication**: Token-based security for all API endpoints

### Frontend Components
- **Authentication Section**: Token-based user authentication
- **Upload Interface**: Drag-and-drop PDF upload with progress feedback  
- **Q&A Interface**: Question input with AI-powered answer display
- **Responsive Design**: Works on desktop and mobile devices

### Technology Stack
- **Framework**: Next.js 14 (Pages Router)
- **AI/ML**: OpenAI API (GPT-3.5-turbo, text-embedding-ada-002)
- **Vector Database**: Pinecone
- **PDF Processing**: pdf-parse
- **File Upload**: Multer
- **Authentication**: JWT tokens
- **Styling**: CSS Modules with modern design

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- OpenAI API account with credits
- Pinecone account and API key

### Installation

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd pdf-qa-app
   npm install
   ```

2. **Environment setup**
   Create `.env.local` in the root directory:
   ```env
   OPENAI_API_KEY=sk-proj-your_openai_api_key_here
   PINECONE_API_KEY=pcsk_your_pinecone_api_key_here
   PINECONE_ENVIRONMENT=us-west1-gcp
   NEXTAUTH_SECRET=your_random_secret_here
   NEXTAUTH_URL=http://localhost:3000
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open application**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 API Keys Setup Guide

### OpenAI API Setup

1. **Create Account**: Visit [OpenAI Platform](https://platform.openai.com/)
2. **Add Payment Method**: Go to Settings → Billing → Payment methods
3. **Add Credits**: Purchase credits ($5-10 recommended for testing)
4. **Generate API Key**: 
   - Go to Settings → API keys
   - Click "Create new secret key"
   - Copy the key (starts with `sk-proj-` or `sk-`)
   - Add to `.env.local` as `OPENAI_API_KEY`

### Pinecone Setup

1. **Sign up**: Visit [Pinecone](https://www.pinecone.io/)
2. **Create Project**: Set up a new project in the dashboard
3. **Get Credentials**:
   - **API Key**: Found in project settings
   - **Environment**: Usually `us-west1-gcp`, `us-east1-gcp`, etc.
4. **Add to `.env.local`**:
   ```env
   PINECONE_API_KEY=pcsk_your_key_here
   PINECONE_ENVIRONMENT=us-west1-gcp
   ```

### Generate NextAuth Secret

```bash
# Generate random secret (32 characters)
openssl rand -base64 32
# Or use: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## 🤖 Enabling Full AI Functionality

Currently, the app uses mock responses to demonstrate functionality. To enable real AI:

### Step 1: Add OpenAI Credits

1. **Check Current Usage**: https://platform.openai.com/usage
2. **Add Credits**: 
   - Go to https://platform.openai.com/settings/organization/billing
   - Add payment method
   - Purchase credits ($5-20 recommended)
3. **Verify Credits**: Wait 5-10 minutes for credits to be available

### Step 2: Switch to Production Endpoints

Update the frontend to use real AI endpoints:

In `pages/index.js`, change these lines:

```javascript
// FROM (Mock endpoints):
fetch('/api/upload-pdf-mock', {
fetch('/api/ask-question-mock', {

// TO (Real AI endpoints):
fetch('/api/upload-pdf', {
fetch('/api/ask-question', {
```

### Step 3: Test Real AI Functionality

1. **Restart development server**:
   ```bash
   npm run dev
   ```

2. **Upload a PDF** and verify you see:
   - "PDF processed successfully"
   - Real chunk count and embedding count

3. **Ask questions** and verify you get:
   - AI-generated answers based on PDF content
   - Relevant, contextual responses

### Step 4: Monitor Usage

- **Track API calls**: https://platform.openai.com/usage
- **Set spending limits**: Configure in OpenAI billing settings
- **Monitor costs**: 
  - Text embedding: ~$0.0001 per 1K tokens
  - GPT-3.5-turbo: ~$0.002 per 1K tokens

## 💡 Usage Instructions

### 1. Authentication
- Click "Get Demo Token" to authenticate
- Green checkmark indicates successful authentication

### 2. Upload PDF
- Click "Choose File" and select a PDF (max 10MB)
- Click "Upload PDF"
- Wait for "PDF processed successfully!" message

### 3. Ask Questions
- Enter questions about your PDF in the text area
- Click "Ask Question"
- Receive AI-powered answers based on document content

### Example Questions
- "What is this document about?"
- "Summarize the main points"
- "What are the key findings?"
- "Explain the methodology used"

## 🛠️ Development

### Project Structure
```
pdf-qa-app/
├── lib/
│   ├── auth.js          # Authentication utilities
│   ├── pinecone.js      # Vector database setup
│   ├── openai.js        # OpenAI API helpers
│   └── utils.js         # Utility functions
├── pages/
│   ├── index.js         # Main application page
│   ├── api/
│   │   ├── upload-pdf.js      # PDF processing endpoint
│   │   ├── ask-question.js    # Q&A endpoint
│   │   └── test-env.js        # Environment testing
└── styles/
    ├── globals.css      # Global styles
    └── Home.module.css  # Component styles
```

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run test         # Run tests (if configured)
```

### Environment Variables
| Variable | Description | Example |
|----------|-------------|---------|
| `OPENAI_API_KEY` | OpenAI API key | `sk-proj-...` |
| `PINECONE_API_KEY` | Pinecone API key | `pcsk_...` |
| `PINECONE_ENVIRONMENT` | Pinecone environment | `us-west1-gcp` |
| `NEXTAUTH_SECRET` | JWT secret | Random 32-char string |
| `NEXTAUTH_URL` | Application URL | `http://localhost:3000` |

## 🔧 Troubleshooting

### Common Issues

#### "Insufficient Quota" Error
```
Error: insufficient_quota (status: 429)
```
**Solution**: Add credits to your OpenAI account

#### "Unable to connect to Pinecone"
**Solutions**:
- Check API key is correct
- Verify environment name matches dashboard
- Ensure Pinecone index exists

#### "No file uploaded" Error
**Solutions**:
- Ensure PDF file size < 10MB
- Check file type is PDF
- Verify authentication token

#### Build/Runtime Errors
```bash
# Clear Next.js cache
rm -rf .next
npm run dev

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Testing Endpoints

Test API endpoints directly:

```bash
# Test environment variables
curl http://localhost:3000/api/test-env

# Test PDF upload
curl -X POST http://localhost:3000/api/upload-pdf \
  -H "Authorization: Bearer demo-token-123" \
  -F "pdf=@test.pdf"

# Test Q&A
curl -X POST http://localhost:3000/api/ask-question \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer demo-token-123" \
  -d '{"question": "What is this about?"}'
```

## 📊 Performance & Scaling

### Current Limitations
- **File Size**: 10MB per PDF
- **Concurrent Users**: Development server limitations
- **API Rate Limits**: Based on OpenAI tier

### Production Recommendations
- Use production database (PostgreSQL/MongoDB) for user management
- Implement proper authentication (NextAuth.js)
- Add caching layer (Redis)
- Set up monitoring (Vercel Analytics, Sentry)
- Configure CDN for file uploads

## 🔒 Security Features

- **API Route Protection**: All endpoints require authentication
- **File Validation**: PDF type and size checking
- **Input Sanitization**: Prevents injection attacks
- **Error Handling**: No sensitive data in error responses
- **User Isolation**: Embeddings tagged with user ID

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
2. **Connect Vercel**: Import repository
3. **Add Environment Variables**: In Vercel dashboard
4. **Deploy**: Automatic deployment on push

### Other Platforms

- **Netlify**: Supports Next.js with build command `npm run build`
- **Railway**: Direct GitHub integration
- **DigitalOcean App Platform**: Container-based deployment

## 📝 API Documentation

### POST /api/upload-pdf
- **Purpose**: Upload and process PDF files
- **Auth**: Required (Bearer token)
- **Input**: PDF file via multipart/form-data
- **Output**: Processing confirmation and metadata

### POST /api/ask-question  
- **Purpose**: Ask questions about uploaded PDFs
- **Auth**: Required (Bearer token)
- **Input**: `{"question": "string"}`
- **Output**: `{"answer": "string", "sources": number}`

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **OpenAI** for GPT and embedding models
- **Pinecone** for vector database infrastructure
- **Vercel** for Next.js framework and hosting
- **pdf-parse** for PDF text extraction

---

## 🆘 Need Help?

- **Issues**: Create GitHub issue with error details
- **Questions**: Check troubleshooting section first
- **API Problems**: Verify environment variables and credentials

**Happy coding!** 🚀