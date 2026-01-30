import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// In a real app, this would verify the JWT/Session
// For this verifiable demo, we simulate a role based on the cookie or header, or default to a safe value
function getMockUserRole(request: NextRequest): string {
    const mockRoleHeader = request.headers.get('x-mock-role');
    if (mockRoleHeader) return mockRoleHeader;

    // Default to strict for security simulation (or open for demo if needed)
    return 'GUEST';
}

export function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    // 1. ASSET PROTECTION
    if (path.startsWith('/_next') || path.startsWith('/api') || path.startsWith('/static')) {
        return NextResponse.next();
    }

    // 2. SUPER ADMIN GATE
    if (path.startsWith('/superadmin')) {
        // Mock Auth Check
        // const role = getMockUserRole(request);
        // if (role !== 'SUPERADMIN') return NextResponse.redirect(new URL('/login', request.url));
        return NextResponse.next();
    }

    // 2. WHITE LABEL PARTNER GATE
    if (path.startsWith('/whitelabel')) {
        // Mock Auth Check
        // const role = getMockUserRole(request);
        // if (role !== 'WHITE_LABEL_ADMIN') return NextResponse.redirect(new URL('/login', request.url));
        return NextResponse.next();
    }

    // 3. ORGANIZATION RBAC GATE
    if (path.startsWith('/org/dashboard')) {
        // Parse Org ID and Role
        // const role = getMockUserRole(request);

        // Security Policy Enforcement (Mocked Structure)
        // if (path.includes('/owner') && role !== 'OWNER') -> Redirect /403
        // if (path.includes('/admin') && role !== 'ADMIN') -> Redirect /403

        return NextResponse.next();
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
}
