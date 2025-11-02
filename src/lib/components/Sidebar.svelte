<script>
	// 菜单项配置
	const menuItems = [
		{ id: 'dashboard', label: '仪表板', icon: '📊', href: '/' },
		{ 
			id: 'users', 
			label: '用户管理', 
			icon: '👥', 
			href: '/users',
			submenu: [
				{ id: 'users-people', label: '人员管理', href: '/users/people' },
				{ id: 'users-roles', label: '角色管理', href: '/users/roles' }
			]
		},
		{ id: 'settings', label: '系统设置', icon: '⚙️', href: '/settings' },
		{ id: 'reports', label: '报表统计', icon: '📈', href: '/reports' },
		{ id: 'help', label: '帮助中心', icon: '❓', href: '/help' }
	];
	
	let activeMenu = 'dashboard';
	let openSubmenus = [];
	
	function setActiveMenu(menuId) {
		activeMenu = menuId;
		// 关闭所有子菜单
		openSubmenus = [];
	}
	
	function toggleSubmenu(menuId) {
		if (openSubmenus.includes(menuId)) {
			openSubmenus = openSubmenus.filter(id => id !== menuId);
		} else {
			openSubmenus = [menuId];
		}
	}
	
	// 检查是否有子菜单且是否展开
	function hasSubmenu(menu) {
		return menu.submenu && menu.submenu.length > 0;
	}
	
	function isSubmenuOpen(menuId) {
		return openSubmenus.includes(menuId);
	}
	
	// 检查子菜单项是否处于活动状态
	function isSubmenuActive(menu) {
		if (!menu.submenu) return false;
		return menu.submenu.some(item => activeMenu === item.id);
	}
</script>

<div class="sidebar">
	<div class="sidebar-header">
		<h2 class="logo">Trae Admin</h2>
	</div>
	
	<nav class="sidebar-nav">
		<ul class="menu-list">
			{#each menuItems as item}
				<li class="menu-item {activeMenu === item.id || isSubmenuActive(item) ? 'active' : ''}">
					{#if hasSubmenu(item)}
						<button 
							class="menu-link submenu-toggle"
							on:click={() => toggleSubmenu(item.id)}
						>
							<span class="menu-icon">{item.icon}</span>
							<span class="menu-label">{item.label}</span>
							<span class="submenu-arrow">
								{isSubmenuOpen(item.id) ? '▼' : '▶️'}
							</span>
						</button>
						
						{#if isSubmenuOpen(item.id)}
							<ul class="submenu-list">
								{#each item.submenu as subItem}
									<li class="submenu-item {activeMenu === subItem.id ? 'active' : ''}">
										<a 
											href={subItem.href} 
											class="submenu-link"
											on:click={() => setActiveMenu(subItem.id)}
										>
											<span class="submenu-label">{subItem.label}</span>
										</a>
									</li>
								{/each}
							</ul>
						{/if}
					{:else}
						<a 
							href={item.href} 
							class="menu-link"
							on:click={() => setActiveMenu(item.id)}
						>
							<span class="menu-icon">{item.icon}</span>
							<span class="menu-label">{item.label}</span>
						</a>
					{/if}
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

/* 子菜单样式 */
.submenu-toggle {
	width: 100%;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0.75rem 1rem;
	color: #cbd5e1;
	text-decoration: none;
	transition: all 0.2s ease;
	border-left: 3px solid transparent;
	background: none;
	border: none;
	cursor: pointer;
	font-weight: 500;
	text-align: left;
}

.submenu-toggle:hover {
	background: rgba(255, 255, 255, 0.05);
	color: #f1f5f9;
}

.submenu-arrow {
	font-size: 0.75rem;
	transition: transform 0.2s ease;
}

.submenu-list {
	list-style: none;
	margin: 0;
	padding: 0;
	padding-left: 1.5rem;
	border-left: 1px solid #334155;
}

.submenu-item {
	margin: 0.125rem 0;
}

.submenu-link {
	display: flex;
	align-items: center;
	padding: 0.5rem 0.75rem;
	color: #94a3b8;
	text-decoration: none;
	transition: all 0.2s ease;
	font-size: 0.875rem;
	border-left: 3px solid transparent;
}

.submenu-link:hover {
	background: rgba(255, 255, 255, 0.03);
	color: #f1f5f9;
}

.submenu-item.active .submenu-link {
	background: rgba(59, 130, 246, 0.1);
	color: #3b82f6;
	border-left-color: #3b82f6;
}

.submenu-label {
	font-weight: 400;
}

/* 活动菜单的箭头样式 */
.menu-item.active .submenu-arrow {
	transform: rotate(90deg);
}
	
	@media (max-width: 768px) {
		.sidebar {
			transform: translateX(-100%);
			transition: transform 0.3s ease;
		}
	}
</style>