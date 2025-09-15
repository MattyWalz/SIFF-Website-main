import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
	// Redirect any uppercase path segments to lowercase to avoid 404s on case-sensitive hosts
	const currentUrl = request.nextUrl
	const lowercasedPathname = currentUrl.pathname.toLowerCase()
	if (currentUrl.pathname !== lowercasedPathname) {
		const lowercaseUrl = currentUrl.clone()
		lowercaseUrl.pathname = lowercasedPathname
		return NextResponse.redirect(lowercaseUrl, 308)
	}

	// Check if the request is HTTP (not HTTPS)
	if (request.headers.get('x-forwarded-proto') === 'http') {
		// Redirect to HTTPS
		const url = request.nextUrl.clone()
		url.protocol = 'https:'
		return NextResponse.redirect(url, 301)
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
