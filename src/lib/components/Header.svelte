<script>
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	
	let user = {
		name: '访客',
		avatar: '👤',
		role: '未登录'
	};
	
	let showUserMenu = false;
	
	// 将图片路径转换为对应的图标
	function getAvatarIcon(avatarPath) {
		if (!avatarPath || typeof avatarPath !== 'string') return '👤';
		
		// 如果是图片路径，根据路径特征返回对应的图标
		if (avatarPath.includes('admin')) return '👑';
		if (avatarPath.includes('user1')) return '👨';
		if (avatarPath.includes('user2')) return '👩';
		if (avatarPath.includes('user')) return '👤';
		
		// 默认返回用户图标
		return '👤';
	}
	
	onMount(() => {
		// 从localStorage读取用户信息
		if (typeof window !== 'undefined') {
			const userData = localStorage.getItem('user');
			if (userData) {
				const parsedUser = JSON.parse(userData);
				user = {
					name: parsedUser.name || '用户',
					avatar: getAvatarIcon(parsedUser.avatar) || '👤',
					role: parsedUser.role === 'admin' ? '管理员' : '普通用户'
				};
			}
		}
	});
	
	function toggleUserMenu() {
		showUserMenu = !showUserMenu;
	}
	
	function handleLogout() {
		// 清除localStorage中的用户信息
		if (typeof window !== 'undefined') {
			localStorage.removeItem('user');
			localStorage.removeItem('token');
		}
		
		// 跳转到登录页面
		goto('/login');
		showUserMenu = false;
	}
	
	function handleProfile() {
		goto('/profile');
		showUserMenu = false;
	}
</script>

<header class="header">
	<div class="header-left">
		<button class="menu-toggle" on:click={() => console.log('Toggle sidebar')}>
			<span class="menu-icon">☰</span>
		</button>
		<h1 class="page-title">仪表板</h1>
	</div>
	
	<div class="header-right">
		<div class="user-info">
			<button class="user-avatar" on:click={toggleUserMenu}>
				<span class="avatar">{user.avatar}</span>
				<span class="user-name">{user.name}</span>
				<span class="dropdown-arrow">▼</span>
			</button>
			
			{#if showUserMenu}
				<div class="user-menu">
					<div class="menu-header">
						<div class="menu-avatar">{user.avatar}</div>
						<div class="menu-user-info">
							<div class="menu-user-name">{user.name}</div>
							<div class="menu-user-role">{user.role}</div>
						</div>
					</div>
					<div class="menu-divider"></div>
					<button class="menu-item" on:click={handleProfile}>
						<span class="menu-item-icon">👤</span>
						<span class="menu-item-text">个人中心</span>
					</button>
					<button class="menu-item" on:click={handleLogout}>
						<span class="menu-item-icon">🚪</span>
						<span class="menu-item-text">退出登录</span>
					</button>
				</div>
			{/if}
		</div>
	</div>
</header>

<style>
	.header {
		height: 64px;
		background: white;
		border-bottom: 1px solid #e2e8f0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 1.5rem;
		position: fixed;
		top: 0;
		left: 250px;
		right: 0;
		z-index: 30;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
	}
	
	.header-left {
		display: flex;
		align-items: center;
		gap: 1rem;
	}
	
	.menu-toggle {
		display: none;
		background: none;
		border: none;
		padding: 0.5rem;
		border-radius: 0.375rem;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	
	.menu-toggle:hover {
		background: #f1f5f9;
	}
	
	.menu-icon {
		font-size: 1.25rem;
		color: #64748b;
	}
	
	.page-title {
		font-size: 1.25rem;
		font-weight: 600;
		color: #1e293b;
		margin: 0;
	}
	
	.header-right {
		display: flex;
		align-items: center;
	}
	
	.user-info {
		position: relative;
	}
	
	.user-avatar {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem;
		border-radius: 0.5rem;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	
	.user-avatar:hover {
		background: #f1f5f9;
	}
	
	.avatar {
		font-size: 1.5rem;
	}
	
	.user-name {
		font-weight: 500;
		color: #1e293b;
	}
	
	.dropdown-arrow {
		font-size: 0.75rem;
		color: #64748b;
	}
	
	.user-menu {
		position: absolute;
		top: 100%;
		right: 0;
		background: white;
		border: 1px solid #e2e8f0;
		border-radius: 0.5rem;
		box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
		min-width: 200px;
		z-index: 50;
		margin-top: 0.5rem;
	}
	
	.menu-header {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 1rem;
		border-bottom: 1px solid #f1f5f9;
	}
	
	.menu-avatar {
		font-size: 1.5rem;
	}
	
	.menu-user-info {
		flex: 1;
	}
	
	.menu-user-name {
		font-weight: 600;
		color: #1e293b;
		font-size: 0.875rem;
	}
	
	.menu-user-role {
		font-size: 0.75rem;
		color: #64748b;
	}
	
	.menu-divider {
		height: 1px;
		background: #f1f5f9;
		margin: 0.5rem 0;
	}
	
	.menu-item {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		width: 100%;
		padding: 0.75rem 1rem;
		background: none;
		border: none;
		cursor: pointer;
		transition: background-color 0.2s;
		font-size: 0.875rem;
		color: #475569;
	}
	
	.menu-item:hover {
		background: #f8fafc;
		color: #1e293b;
	}
	
	.menu-item-icon {
		font-size: 1rem;
	}
	
	.menu-item-text {
		font-weight: 500;
	}
	
	@media (max-width: 768px) {
		.header {
			left: 0;
		}
		
		.menu-toggle {
			display: block;
		}
	}
</style>