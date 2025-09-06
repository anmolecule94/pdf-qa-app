import { useState } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isAsking, setIsAsking] = useState(false);
  const [token, setToken] = useState('');
  const [isPdfUploaded, setIsPdfUploaded] = useState(false);

  // Simple authentication (for demo purposes)
  const handleAuth = () => {
    const simpleToken = 'demo-token-' + Date.now();
    setToken(simpleToken);
    localStorage.setItem('token', simpleToken);
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!file || !token) {
      alert('Please select a file and authenticate first');
      return;
    }

    console.log('📤 Starting file upload...', {
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      token: token
    });

    setIsUploading(true);
    const formData = new FormData();
    formData.append('pdf', file);

    try {
      console.log('🚀 Sending request to /api/upload-pdf-test...');
      const response = await fetch('/api/upload-pdf-test', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      console.log('📡 Response received:', {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries())
      });

      const result = await response.json();
      console.log('📋 Response data:', result);
      
      if (response.ok) {
        alert(`PDF uploaded and processed successfully!\n\nDetails:\n- Chunks processed: ${result.chunksProcessed}\n- Embeddings created: ${result.embeddingsCreated}\n- Filename: ${result.filename}`);
        setIsPdfUploaded(true);
      } else {
        console.error('❌ Upload failed:', result);
        alert('Error: ' + (result.error || 'Unknown error occurred'));
      }
    } catch (error) {
      console.error('💥 Network/Parse error:', error);
      alert('Upload failed: ' + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleAskQuestion = async (e) => {
    e.preventDefault();
    if (!question || !token) {
      alert('Please enter a question and authenticate first');
      return;
    }

    setIsAsking(true);
    try {
      const response = await fetch('/api/ask-question-mock', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ question }),
      });

      const result = await response.json();
      
      if (response.ok) {
        setAnswer(result.answer);
      } else {
        alert('Error: ' + result.error);
      }
    } catch (error) {
      alert('Question failed: ' + error.message);
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>PDF Q&A App</title>
        <meta name="description" content="Ask questions about your PDF documents" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>
          PDF Q&A App
        </h1>

        <div className={styles.grid}>
          {/* Authentication Section */}
          <div className={styles.card}>
            <h2>1. Authenticate</h2>
            {!token ? (
              <button onClick={handleAuth} className={styles.button}>
                Get Demo Token
              </button>
            ) : (
              <p style={{ color: 'green' }}>✓ Authenticated</p>
            )}
          </div>

          {/* Upload Section */}
          <div className={styles.card}>
            <h2>2. Upload PDF</h2>
            <form onSubmit={handleFileUpload}>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setFile(e.target.files[0])}
                disabled={!token}
                className={styles.fileInput}
              />
              <button 
                type="submit" 
                disabled={!file || !token || isUploading}
                className={styles.button}
              >
                {isUploading ? 'Processing...' : 'Upload PDF'}
              </button>
            </form>
            {isPdfUploaded && <p style={{ color: 'green' }}>✓ PDF processed successfully!</p>}
          </div>

          {/* Question Section */}
          <div className={styles.card}>
            <h2>3. Ask Questions</h2>
            <form onSubmit={handleAskQuestion}>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask a question about your PDF..."
                disabled={!token || !isPdfUploaded}
                rows={3}
                className={styles.textarea}
              />
              <button 
                type="submit" 
                disabled={!question || !token || !isPdfUploaded || isAsking}
                className={styles.button}
              >
                {isAsking ? 'Thinking...' : 'Ask Question'}
              </button>
            </form>

            {answer && (
              <div className={styles.answer}>
                <h3>Answer:</h3>
                <p>{answer}</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}