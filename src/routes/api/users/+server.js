import { json } from '@sveltejs/kit';
import { users } from '$lib/data/users';

// GET /api/users - Get all users except admins
export async function GET() {
	// Filter out admin users
	const regularUsers = users.filter(user => user.role !== 'admin');
	
	// Return users without passwords
	const usersWithoutPasswords = regularUsers.map(user => {
		const { password, ...userWithoutPassword } = user;
		return userWithoutPassword;
	});

	return json(usersWithoutPasswords);
}

// PUT /api/users/:id/permissions - Update user permissions
export async function PUT({ params, request }) {
	const userId = parseInt(params.id);
	const { permissions } = await request.json();

	// Find the user
	const userIndex = users.findIndex(user => user.id === userId);
	if (userIndex === -1) {
		return json({ error: 'User not found' }, { status: 404 });
	}

	// Update user permissions
	users[userIndex].permissions = permissions;

	// Return updated user without password
	const { password, ...updatedUser } = users[userIndex];
	return json(updatedUser);
}
