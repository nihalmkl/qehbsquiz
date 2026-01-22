import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth/jwt';
import { NextRequest } from 'next/server';
export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;

  if (path.startsWith('/admin')) {
    const adminToken = req.cookies.get('admin_token')?.value;

    if (path === '/admin/login') {
      if (adminToken) {
        const verifiedPayload = await verifyToken(adminToken);
        if (verifiedPayload && verifiedPayload.role === 'admin') {
          return NextResponse.redirect(new URL('/admin/quiz', req.url));
        }
      }
      return noCacheResponse(); 
    }

    const verifiedPayload = adminToken ? await verifyToken(adminToken) : null;
    if (!verifiedPayload || verifiedPayload.role !== 'admin') {
      return NextResponse.redirect(new URL('/login', req.url));
    }
    
    return NextResponse.next();
  }


  const userToken = req.cookies.get('user_token')?.value;

  if (path === '/login' || path === '/register') {
    if (userToken) {
      const verifiedPayload = await verifyToken(userToken);
      if (verifiedPayload) {
        return NextResponse.redirect(new URL('/', req.url));
      }
    }

    return noCacheResponse();
  }

  if (path === '/') {
    const verifiedPayload = userToken ? await verifyToken(userToken) : null;
    
    if (!verifiedPayload) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  return NextResponse.next();
}

function noCacheResponse() {
  const response = NextResponse.next();
  response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  response.headers.set('Pragma', 'no-cache');
  response.headers.set('Expires', '0');
  return response;
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/login',
    '/register',
    '/'
  ],
};