<script>
	import { onMount } from 'svelte';
	
	let roles = [];
	let isLoading = true;
	let errorMessage = '';
	
	// 当前用户信息
	let currentUser = {
		role: 'user'
	};
	
	// 权限选项
	const permissionOptions = [
		{ id: 'manage_users', label: '管理用户', description: '创建、编辑和删除用户' },
		{ id: 'manage_roles', label: '管理角色', description: '创建、编辑和删除角色' },
		{ id: 'view_reports', label: '查看报表', description: '查看系统报表统计' },
		{ id: 'manage_settings', label: '管理设置', description: '修改系统设置' },
		{ id: 'view_dashboard', label: '查看仪表板', description: '查看系统仪表板' }
	];
	
	onMount(() => {
		// 获取当前用户信息
		if (typeof window !== 'undefined') {
			const userData = localStorage.getItem('user');
			if (userData) {
				currentUser = JSON.parse(userData);
			}
		}
		
		// 加载角色数据
		loadRoles();
	});
	
	// 加载角色数据
	async function loadRoles() {
		try {
			isLoading = true;
			// 在实际应用中，这里应该从API加载角色数据
			// 由于是mock数据，我们直接创建默认角色
			roles = [
				{
					id: 1,
					name: '管理员',
					code: 'admin',
					permissions: ['manage_users', 'manage_roles', 'view_reports', 'manage_settings', 'view_dashboard'],
					createdAt: '2024-01-01T00:00:00.000Z'
				},
				{
					id: 2,
					name: '普通用户',
					code: 'user',
					permissions: ['view_dashboard'],
					createdAt: '2024-01-01T00:00:00.000Z'
				}
			];
		} catch (error) {
			console.error('加载角色数据错误:', error);
			errorMessage = '加载角色数据失败，请稍后重试';
		} finally {
			isLoading = false;
		}
	}
	
	// 检查角色是否有某个权限
	function hasPermission(role, permissionId) {
		return role.permissions.includes(permissionId);
	}
	
	// 切换角色的权限
	function togglePermission(role, permissionId) {
		if (hasPermission(role, permissionId)) {
			// 移除权限
			role.permissions = role.permissions.filter(p => p !== permissionId);
		} else {
			// 添加权限
			role.permissions.push(permissionId);
		}
	}
	
	// 保存角色修改
	async function saveRoleChanges(role) {
		try {
			// 在实际应用中，这里应该调用API保存角色修改
			console.log('保存角色修改:', role);
			// 模拟保存成功
			alert('角色权限已更新');
		} catch (error) {
			console.error('保存角色修改错误:', error);
			errorMessage = '保存角色修改失败，请稍后重试';
		}
	}
	
	// 检查是否有权限进行操作
	function canPerformAction() {
		return currentUser.role === 'admin';
	}
</script>

<div class="roles-management">
	<!-- 页面头部 -->
	<div class="page-header">
		<h1 class="page-title">角色管理</h1>
		<p class="page-description">管理系统的用户角色和权限</p>
	</div>
	
	<!-- 错误信息显示 -->
	{#if errorMessage}
		<div class="error-message">
			{errorMessage}
		</div>
	{/if}
	
	<!-- 角色列表 -->
	{#if isLoading}
		<div class="loading-indicator">
			加载中...
		</div>
	{:else if roles.length === 0}
		<div class="empty-state">
			没有找到角色
		</div>
	{:else}
		<div class="roles-container">
			{#each roles as role}
				<div class="role-card">
					<div class="role-header">
						<div class="role-info">
							<h3 class="role-name">{role.name}</h3>
							<p class="role-code">{role.code}</p>
						</div>
						<div class="role-meta">
							<p class="role-created">创建时间: {new Date(role.createdAt).toLocaleDateString('zh-CN')}</p>
							<p class="permission-count">权限数量: {role.permissions.length}</p>
						</div>
					</div>
					
					<div class="role-permissions">
						<h4 class="permissions-title">权限设置</h4>
						<div class="permissions-list">
							{#each permissionOptions as permission}
								<div class="permission-item">
									<input 
										type="checkbox"
										id={`permission-${role.id}-${permission.id}`}
										checked={hasPermission(role, permission.id)}
										on:change={() => togglePermission(role, permission.id)}
										disabled={!canPerformAction() || role.code === 'admin'}
									/>
									<label 
										for={`permission-${role.id}-${permission.id}`}
										class="permission-label"
									>
										{permission.label}
										<span class="permission-description">{permission.description}</span>
									</label>
								</div>
							{/each}
						</div>
					</div>
					
					<div class="role-actions">
						{#if canPerformAction() && role.code !== 'admin'}
							<button 
								class="save-button"
								on:click={() => saveRoleChanges(role)}
							>
								保存修改
							</button>
						{:else}
							<button class="view-button" disabled>
								查看权限
							</button>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>

<style>
	.roles-management {
		max-width: 1000px;
		margin: 0 auto;
	}
	
	.page-header {
		margin-bottom: 2rem;
	}
	
	.page-title {
		font-size: 1.875rem;
		font-weight: 700;
		color: #1e293b;
		margin: 0 0 0.5rem 0;
	}
	
	.page-description {
		color: #64748b;
		margin: 0;
	}
	
	.error-message {
		background-color: #fee2e2;
		border: 1px solid #fecaca;
		border-radius: 0.375rem;
		color: #dc2626;
		padding: 0.75rem 1rem;
		margin-bottom: 1.5rem;
	}
	
	.loading-indicator {
		text-align: center;
		padding: 2rem;
		color: #64748b;
	}
	
	.empty-state {
		text-align: center;
		padding: 2rem;
		color: #64748b;
		background-color: #f8fafc;
		border-radius: 0.375rem;
	}
	
	.roles-container {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}
	
	.role-card {
		background-color: white;
		border-radius: 0.75rem;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
		overflow: hidden;
	}
	
	.role-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1.5rem;
		background-color: #f8fafc;
		border-bottom: 1px solid #e5e7eb;
	}
	
	.role-info {
		flex: 1;
	}
	
	.role-name {
		font-size: 1.25rem;
		font-weight: 600;
		color: #1e293b;
		margin: 0 0 0.25rem 0;
	}
	
	.role-code {
		font-size: 0.875rem;
		color: #64748b;
		margin: 0;
	}
	
	.role-meta {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
	}
	
	.role-created,
	.permission-count {
		font-size: 0.75rem;
		color: #64748b;
		margin: 0 0 0.25rem 0;
	}
	
	.role-permissions {
		padding: 1.5rem;
	}
	
	.permissions-title {
		font-size: 1.125rem;
		font-weight: 600;
		color: #1e293b;
		margin: 0 0 1rem 0;
	}
	
	.permissions-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	
	.permission-item {
		display: flex;
		align-items: flex-start;
		gap: 0.5rem;
	}
	
	.permission-item input[type="checkbox"] {
		margin-top: 0.25rem;
		accent-color: #3b82f6;
	}
	
	.permission-label {
		flex: 1;
		font-weight: 500;
		color: #374151;
		cursor: pointer;
	}
	
	.permission-description {
		display: block;
		font-size: 0.75rem;
		color: #64748b;
		font-weight: 400;
		margin-top: 0.25rem;
	}
	
	.role-actions {
		display: flex;
		justify-content: flex-end;
		padding: 1rem 1.5rem;
		border-top: 1px solid #e5e7eb;
		background-color: #f8fafc;
	}
	
	.save-button {
		background-color: #3b82f6;
		color: white;
		border: none;
		border-radius: 0.375rem;
		padding: 0.5rem 1rem;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	
	.save-button:hover {
		background-color: #2563eb;
	}
	
	.view-button {
		background-color: #64748b;
		color: white;
		border: none;
		border-radius: 0.375rem;
		padding: 0.5rem 1rem;
		cursor: pointer;
		transition: background-color 0.2s;
		opacity: 0.7;
	}
	
	.view-button:hover {
		background-color: #475569;
	}
	
	/* 响应式设计 */
	@media (max-width: 768px) {
		.role-header {
			flex-direction: column;
			align-items: flex-start;
			gap: 1rem;
		}
		
		.role-meta {
			align-items: flex-start;
		}
	}
</style>