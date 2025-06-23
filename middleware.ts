import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  const path = req.nextUrl.pathname;

  const isAuth = !!token;
  const isProtectedRoute = path.startsWith('/cart');
  const isPublicRoute = ['/login', '/register'].includes(path);

  // No está logueado e intenta entrar a /cart
  if (!isAuth && isProtectedRoute) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // Ya está logueado e intenta entrar a /login o /register
  if (isAuth && isPublicRoute) {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}

// Solo aplicar middleware en rutas protegidas y de autenticación
export const config = {
  matcher: ['/cart', '/login', '/register'],
};
