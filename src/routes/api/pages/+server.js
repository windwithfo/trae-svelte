import { json } from '@sveltejs/kit';

// GET /api/pages - Get all accessible pages except login
export async function GET() {
	// Define all accessible pages in the application
	// This should be maintained as new pages are added
	const pages = [
		{ name: 'Dashboard', path: '/' },
		{ name: 'Profile', path: '/profile' },
		{ name: 'Settings', path: '/settings' },
		{ name: 'System Management', path: '/system' }
	];

	return json({ pages });
}
