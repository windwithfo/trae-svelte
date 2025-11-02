<script>
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	// State variables
	let users = [];
	let pages = [];
	let selectedUser = null;
	let selectedPermissions = [];
	let isLoading = true;
	let error = null;

	// Fetch all users
	async function fetchUsers() {
		try {
			const response = await fetch('/api/users');
			if (!response.ok) {
				throw new Error('Failed to fetch users');
			}
			const data = await response.json();
			users = data.users;
		} catch (err) {
			error = err.message;
			console.error('Error fetching users:', err);
		}
	}

	// Fetch all pages except login
	async function fetchPages() {
		try {
			const response = await fetch('/api/pages');
			if (!response.ok) {
				throw new Error('Failed to fetch pages');
			}
			const data = await response.json();
			pages = data.pages;
		} catch (err) {
			error = err.message;
			console.error('Error fetching pages:', err);
		}
	}

	// Update user permissions
	async function updatePermissions() {
		if (!selectedUser) return;

		try {
			const response = await fetch(`/api/users/${selectedUser.id}/permissions`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ permissions: selectedPermissions }),
			});

			if (!response.ok) {
				throw new Error('Failed to update permissions');
			}

			// Update local user data
			const updatedUser = await response.json();
			const userIndex = users.findIndex(u => u.id === updatedUser.id);
			if (userIndex !== -1) {
				users[userIndex] = updatedUser;
			}

			alert('Permissions updated successfully');
			selectedUser = null;
			selectedPermissions = [];
		} catch (err) {
			error = err.message;
			console.error('Error updating permissions:', err);
			alert('Failed to update permissions');
		}
	}

	// Select a user to manage permissions
	function selectUserForPermissions(user) {
		selectedUser = user;
		selectedPermissions = [...user.permissions];
	}

	// Toggle a permission
	function togglePermission(pagePath) {
		const index = selectedPermissions.indexOf(pagePath);
		if (index === -1) {
			selectedPermissions.push(pagePath);
		} else {
			selectedPermissions.splice(index, 1);
		}
	}

	// Check if a permission is selected
	function isPermissionSelected(pagePath) {
		return selectedPermissions.includes(pagePath);
	}

	// Go back to home page
	function goHome() {
		goto('/');
	}

	// Initialize data on mount
	onMount(async () => {
		await Promise.all([fetchUsers(), fetchPages()]);
		isLoading = false;
	});
</script>

<svelte:head>
	<title>System Management - Trae</title>
</svelte:head>

<div class="system-management">
	<div class="container">
		<h1>System Management</h1>
		
		{#if isLoading}
			<div class="loading">Loading...</div>
		{:else if error}
			<div class="error">{error}</div>
		{:else}
			<div class="management-content">
				<!-- User List -->
				<div class="user-list">
					<h2>User Management</h2>
					<div class="user-grid">
						{#each users as user}
							<div class="user-card">
								<div class="user-info">
									<h3>{user.name}</h3>
									<p class="email">{user.email}</p>
									<p class="role">{user.role}</p>
								</div>
								<button 
									class="manage-btn"
									on:click={() => selectUserForPermissions(user)}
								>
									Manage Permissions
								</button>
							</div>
						{/each}
					</div>
				</div>

				<!-- Permission Management -->
				{#if selectedUser}
					<div class="permission-management">
						<h2>Manage Permissions for {selectedUser.name}</h2>
						<div class="permission-list">
							{#each pages as page}
								<div class="permission-item">
									<input 
										type="checkbox"
										id={`permission-${page.path}`}
										checked={isPermissionSelected(page.path)}
										on:change={() => togglePermission(page.path)}
									/>
									<label for={`permission-${page.path}`}>
										{page.name} ({page.path})
									</label>
								</div>
							{/each}
						</div>
						<div class="permission-actions">
							<button 
								class="save-btn"
								on:click={updatePermissions}
							>
								Save Permissions
							</button>
							<button 
								class="cancel-btn"
								on:click={() => {
									selectedUser = null;
									selectedPermissions = [];
								}}
							>
								Cancel
							</button>
						</div>
					</div>
				{/if}
			</div>
		{/if}

		<!-- Back to Home Button -->
		<button 
			class="back-home-btn"
			on:click={goHome}
		>
			Back to Home
		</button>
	</div>
</div>

<style>
	.system-management {
		min-height: 100vh;
		background-color: #f5f7fa;
		padding: 2rem 0;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 1rem;
	}

	h1 {
		font-size: 2.5rem;
		color: #2c3e50;
		margin-bottom: 2rem;
		text-align: center;
	}

	.loading, .error {
		text-align: center;
		font-size: 1.2rem;
		padding: 2rem;
	}

	.loading {
		color: #3498db;
	}

	.error {
		color: #e74c3c;
	}

	.management-content {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2rem;
	}

	.user-list h2, .permission-management h2 {
		font-size: 1.5rem;
		color: #2c3e50;
		margin-bottom: 1.5rem;
	}

	.user-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 1.5rem;
	}

	.user-card {
		background-color: white;
		border-radius: 8px;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.user-info h3 {
		font-size: 1.2rem;
		color: #2c3e50;
		margin-bottom: 0.5rem;
	}

	.email, .role {
		font-size: 0.9rem;
		color: #7f8c8d;
	}

	.manage-btn {
		background-color: #3498db;
		color: white;
		border: none;
		border-radius: 4px;
		padding: 0.75rem 1.5rem;
		font-size: 1rem;
		cursor: pointer;
		transition: background-color 0.3s ease;
		margin-top: auto;
	}

	.manage-btn:hover {
		background-color: #2980b9;
	}

	.permission-management {
		background-color: white;
		border-radius: 8px;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
		padding: 1.5rem;
	}

	.permission-list {
		margin-bottom: 2rem;
	}

	.permission-item {
		margin-bottom: 1rem;
	}

	.permission-item input[type="checkbox"] {
		margin-right: 0.75rem;
		transform: scale(1.2);
	}

	.permission-actions {
		display: flex;
		gap: 1rem;
		justify-content: flex-end;
	}

	.save-btn, .cancel-btn {
		padding: 0.75rem 1.5rem;
		font-size: 1rem;
		border: none;
		border-radius: 4px;
		cursor: pointer;
		transition: background-color 0.3s ease;
	}

	.save-btn {
		background-color: #27ae60;
		color: white;
	}

	.save-btn:hover {
		background-color: #229954;
	}

	.cancel-btn {
		background-color: #e74c3c;
		color: white;
	}

	.cancel-btn:hover {
		background-color: #c0392b;
	}

	.back-home-btn {
		display: block;
		margin: 2rem auto 0;
		background-color: #95a5a6;
		color: white;
		border: none;
		border-radius: 4px;
		padding: 0.75rem 1.5rem;
		font-size: 1rem;
		cursor: pointer;
		transition: background-color 0.3s ease;
	}

	.back-home-btn:hover {
		background-color: #7f8c8d;
	}

	@media (min-width: 768px) {
		.management-content {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>