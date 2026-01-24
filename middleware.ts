import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const session = request.cookies.get('session')?.value
    const { pathname } = request.nextUrl

    // Public routes
    if (pathname === '/login' || pathname === '/signup') {
        if (session) {
            try {
                const user = JSON.parse(session)
                return NextResponse.redirect(new URL(`/${user.role}`, request.url))
            } catch {
                // Invalid session, continue
            }
        }
        return NextResponse.next()
    }

    // Protected routes
    if (!session) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
