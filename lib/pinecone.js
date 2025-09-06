import { Pinecone } from '@pinecone-database/pinecone';

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

export async function getOrCreateIndex(indexName = 'pdf-qa') {
  try {
    const indexList = await pinecone.listIndexes();
    
    // Check if index exists
    const indexExists = indexList.indexes?.find(index => index.name === indexName);
    
    if (!indexExists) {
      console.log(`Creating index: ${indexName}`);
      await pinecone.createIndex({
        name: indexName,
        dimension: 1536, // OpenAI embedding dimension
        metric: 'cosine',
        spec: {
          serverless: {
            cloud: 'aws',
            region: 'us-east-1'
          }
        }
      });
      
      // Wait for index to be ready
      console.log('Waiting for index to be ready...');
      await new Promise(resolve => setTimeout(resolve, 60000));
    }
    
    return pinecone.index(indexName);
  } catch (error) {
    console.error('Error with Pinecone index:', error);
    throw error;
  }
}