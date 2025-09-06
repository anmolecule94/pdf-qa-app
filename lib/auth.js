import jwt from 'jsonwebtoken';

export function verifyToken(req) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    throw new Error('No token provided');
  }
  
  // For demo purposes, we'll use a simple validation
  // In production, use proper JWT verification
  if (token.startsWith('demo-token-')) {
    return { id: token }; // Return user object
  }
  
  return jwt.verify(token, process.env.NEXTAUTH_SECRET);
}

export function generateToken(userId) {
  return jwt.sign({ id: userId }, process.env.NEXTAUTH_SECRET, {
    expiresIn: '24h',
  });
}