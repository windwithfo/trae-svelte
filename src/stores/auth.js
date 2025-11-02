import { writable } from 'svelte/store';

// Create a writable store for authentication state
export const isAuthenticated = writable(false);

// Function to check authentication status
export function checkAuth() {
	if (typeof window !== 'undefined') {
		const user = localStorage.getItem('user');
		const token = localStorage.getItem('token');
		const authenticated = !!(user && token);
		isAuthenticated.set(authenticated);
		return authenticated;
	}
	return false;
}

// Function to login a user
export function login(user, token) {
	localStorage.setItem('user', JSON.stringify(user));
	localStorage.setItem('token', token);
	isAuthenticated.set(true);
}

// Function to logout a user
export function logout() {
	localStorage.removeItem('user');
	localStorage.removeItem('token');
	isAuthenticated.set(false);
}
