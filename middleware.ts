import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const role = req.nextauth.token?.role;

    // Rutas protegidas por rol
    if (req.nextUrl.pathname.startsWith('/admin') && role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/unauthorized', req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token, // Sólo deja pasar si está logueado
    },
  }
);

// Solo aplicar middleware en rutas protegidas y de autenticación
export const config = {
  matcher: ['/cart', '/checkout/:path*', '/orders/:path*', '/admin/:path*', '/shipping', '/notifications/:path*'],
};
