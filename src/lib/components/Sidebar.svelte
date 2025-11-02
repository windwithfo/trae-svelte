<script>
	// 菜单项配置
	const menuItems = [
		{ id: 'dashboard', label: '仪表板', icon: '📊', href: '/' },
		{ id: 'users', label: '用户管理', icon: '👥', href: '/users' },
		{ id: 'system', label: '系统管理', icon: '🛠️', href: '/system' },
		{ id: 'settings', label: '系统设置', icon: '⚙️', href: '/settings' },
		{ id: 'reports', label: '报表统计', icon: '📈', href: '/reports' },
		{ id: 'help', label: '帮助中心', icon: '❓', href: '/help' }
	];
	
	let activeMenu = 'dashboard';
	
	function setActiveMenu(menuId) {
		activeMenu = menuId;
	}
</script>

<div class="sidebar">
	<div class="sidebar-header">
		<h2 class="logo">Trae Admin</h2>
	</div>
	
	<nav class="sidebar-nav">
		<ul class="menu-list">
			{#each menuItems as item}
				<li class="menu-item {activeMenu === item.id ? 'active' : ''}">
					<a 
						href={item.href} 
						class="menu-link"
						on:click={() => setActiveMenu(item.id)}
					>
						<span class="menu-icon">{item.icon}</span>
						<span class="menu-label">{item.label}</span>
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</div>

<style>
	.sidebar {
		width: 250px;
		height: 100vh;
		background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
		color: white;
		display: flex;
		flex-direction: column;
		position: fixed;
		left: 0;
		top: 0;
		z-index: 40;
		border-right: 1px solid #334155;
	}
	
	.sidebar-header {
		padding: 1.5rem 1rem;
		border-bottom: 1px solid #334155;
	}
	
	.logo {
		font-size: 1.25rem;
		font-weight: 700;
		color: #f1f5f9;
		margin: 0;
	}
	
	.sidebar-nav {
		flex: 1;
		padding: 1rem 0;
	}
	
	.menu-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	
	.menu-item {
		margin: 0.25rem 0;
	}
	
	.menu-link {
		display: flex;
		align-items: center;
		padding: 0.75rem 1rem;
		color: #cbd5e1;
		text-decoration: none;
		transition: all 0.2s ease;
		border-left: 3px solid transparent;
	}
	
	.menu-link:hover {
		background: rgba(255, 255, 255, 0.05);
		color: #f1f5f9;
	}
	
	.menu-item.active .menu-link {
		background: rgba(59, 130, 246, 0.1);
		color: #3b82f6;
		border-left-color: #3b82f6;
	}
	
	.menu-icon {
		margin-right: 0.75rem;
		font-size: 1.125rem;
	}
	
	.menu-label {
		font-weight: 500;
	}
	
	@media (max-width: 768px) {
		.sidebar {
			transform: translateX(-100%);
			transition: transform 0.3s ease;
		}
	}
</style>