import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, extractTokenFromHeader } from './lib/middleware-auth';

export function middleware(request: NextRequest) {
  console.log('Middleware: Processing API request to', request.nextUrl.pathname);
  
  // Skip middleware for auth routes
  if (request.nextUrl.pathname.startsWith('/api/auth')) {
    console.log('Middleware: Skipping auth route');
    return NextResponse.next();
  }

  // All other API routes require authentication
  const authHeader = request.headers.get('authorization');
  console.log('Middleware: Authorization header:', authHeader ? authHeader.substring(0, 20) + '...' : 'none');
  
  const token = extractTokenFromHeader(authHeader || undefined);
  console.log('Middleware: Extracted token:', token ? token.substring(0, 20) + '...' : 'none');
  
  if (!token) {
    console.log('Middleware: No token found');
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    );
  }

  const decoded = verifyToken(token);
  console.log('Middleware: Decoded token:', decoded);
  if (!decoded) {
    console.log('Middleware: Invalid token');
    return NextResponse.json(
      { error: 'Invalid or expired token' },
      { status: 401 }
    );
  }

  // Add user info to request headers for API routes
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-user-id', decoded.userId);
  requestHeaders.set('x-user-email', decoded.email);
  requestHeaders.set('x-user-name', decoded.name);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    /*
     * Match all API routes
     */
    '/api/:path*',
  ],
}; 