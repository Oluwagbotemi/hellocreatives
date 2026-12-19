import { NextResponse, type NextRequest } from 'next/server'

// On events.hellocreatives.io, an event's details page lives at /<event-link-name>.
// Internally that page is /events/<event-link-name>, so rewrite it there.
// (On other domains, e.g. Vercel previews, /events/<event-link-name> is used directly.)
export function middleware(request: NextRequest) {
    const host = request.headers.get('host') || ''
    if (!host.startsWith('events.')) return NextResponse.next()

    const { pathname } = request.nextUrl
    // Only single-segment paths like "/my-event" (no file extensions).
    if (!/^\/[^/.]+$/.test(pathname)) return NextResponse.next()

    const url = request.nextUrl.clone()
    url.pathname = `/events${pathname}`
    return NextResponse.rewrite(url)
}

export const config = {
    // Skip Next.js internals, API routes, the Studio and other top-level pages.
    matcher: ['/((?!_next|api|studio|events|newsletter|images|icons|fonts|favicon\\.ico).*)'],
}
