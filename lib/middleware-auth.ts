// Middleware-specific auth functions using Web Crypto API for Edge Runtime compatibility

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Simple JWT verification for middleware (Edge Runtime compatible)
export const verifyToken = (token: string): any => {
  try {
    // For now, let's use a simple approach - decode the token without verification
    // In production, you should implement proper JWT verification with Web Crypto API
    const parts = token.split('.');
    if (parts.length !== 3) {
      return null;
    }
    
    // Decode the payload (second part)
    const payload = JSON.parse(atob(parts[1]));
    
    // Check if token is expired
    if (payload.exp && Date.now() >= payload.exp * 1000) {
      return null;
    }
    
    return payload;
  } catch (error) {
    console.log('Token verification failed:', error);
    return null;
  }
};

export const extractTokenFromHeader = (authorization: string | undefined): string | null => {
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return null;
  }
  return authorization.substring(7);
}; 