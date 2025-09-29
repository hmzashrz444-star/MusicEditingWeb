import { NextResponse } from 'next/server';

export async function middleware(request) {
    const token = request.cookies.get('token')?.value;
    const role = request.cookies.get('role')?.value;
    const url = request.nextUrl.clone();

    if (token && role != 'superAdmin' && url.pathname === '/adminDashboard') {
        return NextResponse.rewrite(new URL('/404', request.url))
    }

    if (token && (url.pathname === '/' || url.pathname === '/login' || url.pathname === '/signup' || url.pathname === '/resetpassword' || url.pathname === '/otp' || url.pathname === '/passwordchanged')) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    if (!token && url.pathname.startsWith('/dashboard')) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/dashboard/:path*', // Protect all routes under /dashboard
        '/adminDashboard', // Protect all routes under /dashboard
        '/login',
        '/signup',
        '/resetpassword',
        '/passwordchanged',
        '/otp',
        '/'
    ],
};
