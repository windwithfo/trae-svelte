export const users = [
	{
		id: 1,
		name: 'Admin User',
		email: 'admin@example.com',
		password: 'admin123',
		role: 'admin',
		avatar: '/avatars/admin.png',
		permissions: ['/', '/profile', '/settings', '/system']
	},
	{
		id: 2,
		name: 'Regular User 1',
		email: 'user1@example.com',
		password: 'user123',
		role: 'user',
		avatar: '/avatars/user1.png',
		permissions: ['/', '/profile']
	},
	{
		id: 3,
		name: 'Regular User 2',
		email: 'user2@example.com',
		password: 'user123',
		role: 'user',
		avatar: '/avatars/user2.png',
		permissions: ['/']
	}
];
