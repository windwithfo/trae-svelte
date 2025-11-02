<script>
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	
	let users = [];
	let filteredUsers = [];
	let searchTerm = '';
	let isLoading = true;
	let errorMessage = '';
	
	// 当前用户信息
	let currentUser = {
		role: 'user'
	};
	
	// 编辑用户模态框
	let isEditModalOpen = false;
	let currentEditUser = null;
	
	// 添加用户模态框
	let isAddModalOpen = false;
	let newUser = {
		username: '',
		email: '',
		password: '',
		name: '',
		role: 'user'
	};
	
	// 角色选项
	const roleOptions = [
		{ value: 'user', label: '普通用户' },
		{ value: 'admin', label: '管理员' }
	];
	
	onMount(() => {
		// 获取当前用户信息
		if (typeof window !== 'undefined') {
			const userData = localStorage.getItem('user');
			if (userData) {
				currentUser = JSON.parse(userData);
			}
		}
		
		// 加载用户数据
		loadUsers();
	});
	
	// 加载用户数据
	async function loadUsers() {
		try {
			isLoading = true;
			// 从mock数据加载用户
			const response = await fetch('/mock/users.json');
			if (!response.ok) {
				throw new Error('加载用户数据失败');
			}
			const data = await response.json();
			users = data.users;
			filteredUsers = [...users];
		} catch (error) {
			console.error('加载用户数据错误:', error);
			errorMessage = '加载用户数据失败，请稍后重试';
		} finally {
			isLoading = false;
		}
	}
	
	// 搜索用户
	function searchUsers() {
		if (!searchTerm.trim()) {
			filteredUsers = [...users];
			return;
		}
		
		const term = searchTerm.toLowerCase();
		filteredUsers = users.filter(user => 
			user.name.toLowerCase().includes(term) ||
			user.email.toLowerCase().includes(term) ||
			user.username.toLowerCase().includes(term)
		);
	}
	
	// 打开编辑用户模态框
	function openEditModal(user) {
		currentEditUser = {...user};
		isEditModalOpen = true;
	}
	
	// 关闭编辑用户模态框
	function closeEditModal() {
		currentEditUser = null;
		isEditModalOpen = false;
	}
	
	// 保存编辑的用户
	async function saveEditUser() {
		try {
			// 找到要更新的用户索引
			const index = users.findIndex(user => user.id === currentEditUser.id);
			if (index !== -1) {
				// 更新用户数据
				users[index] = {...currentEditUser};
				filteredUsers = [...users];
				
				// 更新localStorage中的用户信息
				if (typeof window !== 'undefined') {
					const userData = localStorage.getItem('user');
					if (userData) {
						const parsedUser = JSON.parse(userData);
						// 如果是当前用户自己的信息，也更新当前用户
						if (parsedUser.id === currentEditUser.id) {
							localStorage.setItem('user', JSON.stringify(currentEditUser));
							currentUser = currentEditUser;
						}
					}
				}
			}
			closeEditModal();
		} catch (error) {
			console.error('保存用户数据错误:', error);
			errorMessage = '保存用户数据失败，请稍后重试';
		}
	}
	
	// 打开添加用户模态框
	function openAddModal() {
		newUser = {
			username: '',
			email: '',
			password: '',
			name: '',
			role: 'user'
		};
		isAddModalOpen = true;
	}
	
	// 关闭添加用户模态框
	function closeAddModal() {
		isAddModalOpen = false;
	}
	
	// 添加新用户
	async function addNewUser() {
		try {
			// 验证表单
			if (!newUser.username || !newUser.email || !newUser.password || !newUser.name) {
				errorMessage = '请填写所有必填字段';
				return;
			}
			
			// 创建新用户对象
			const newUserId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
			const user = {
				id: newUserId,
				...newUser,
				avatar: `/avatars/user${newUserId}.jpg`,
				createdAt: new Date().toISOString(),
				lastLogin: new Date().toISOString()
			};
			
			// 添加到用户列表
			users.push(user);
			filteredUsers = [...users];
			
			closeAddModal();
		} catch (error) {
			console.error('添加用户数据错误:', error);
			errorMessage = '添加用户数据失败，请稍后重试';
		}
	}
	
	// 删除用户
	function deleteUser(userId) {
		if (confirm('确定要删除这个用户吗？')) {
			try {
				// 从用户列表中删除
				users = users.filter(user => user.id !== userId);
				filteredUsers = [...users];
			} catch (error) {
				console.error('删除用户数据错误:', error);
				errorMessage = '删除用户数据失败，请稍后重试';
			}
		}
	}
	
	// 检查是否有权限进行操作
	function canPerformAction() {
		return currentUser.role === 'admin';
	}
</script>

<div class="people-management">
	<!-- 页面头部 -->
	<div class="page-header">
		<h1 class="page-title">人员管理</h1>
		<p class="page-description">管理系统的登录用户</p>
	</div>
	
	<!-- 错误信息显示 -->
	{#if errorMessage}
		<div class="error-message">
			{errorMessage}
		</div>
	{/if}
	
	<!-- 搜索和操作区域 -->
	<div class="search-and-actions">
		<div class="search-container">
			<input 
				type="text"
				placeholder="搜索用户..."
				bind:value={searchTerm}
				on:input={searchUsers}
				class="search-input"
			/>
			<button class="search-button">
				🔍
			</button>
		</div>
		
		{#if canPerformAction()}
			<button class="add-user-button" on:click={openAddModal}>
				+ 添加用户
			</button>
		{/if}
	</div>
	
	<!-- 用户列表 -->
	{#if isLoading}
		<div class="loading-indicator">
			加载中...
		</div>
	{:else if filteredUsers.length === 0}
		<div class="empty-state">
			没有找到用户
		</div>
	{:else}
		<div class="users-table-container">
			<table class="users-table">
				<thead>
					<tr>
						<th>ID</th>
						<th>姓名</th>
						<th>用户名</th>
						<th>邮箱</th>
						<th>角色</th>
						<th>创建时间</th>
						<th>最后登录</th>
						<th>操作</th>
					</tr>
				</thead>
				<tbody>
					{#each filteredUsers as user}
						<tr>
							<td>{user.id}</td>
							<td>{user.name}</td>
							<td>{user.username}</td>
							<td>{user.email}</td>
							<td>
								<span class="role-badge {user.role === 'admin' ? 'admin' : 'user'}">
									{user.role === 'admin' ? '管理员' : '普通用户'}
								</span>
							</td>
							<td>{new Date(user.createdAt).toLocaleDateString('zh-CN')}</td>
							<td>{new Date(user.lastLogin).toLocaleDateString('zh-CN')}</td>
							<td>
								{#if canPerformAction()}
									<button 
										class="edit-button"
										on:click={() => openEditModal(user)}
									>
										编辑
									</button>
									<button 
										class="delete-button"
										on:click={() => deleteUser(user.id)}
									>
										删除
									</button>
								{:else}
									<button class="view-button">
										查看
									</button>
								{/if}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
	
	<!-- 编辑用户模态框 -->
	{#if isEditModalOpen && currentEditUser}
		<div class="modal-overlay" on:click={closeEditModal}>
			<div class="modal" on:click|stopPropagation>
				<div class="modal-header">
					<h2>编辑用户</h2>
					<button class="close-button" on:click={closeEditModal}>×</button>
				</div>
				<div class="modal-body">
					<div class="form-group">
						<label class="form-label">姓名</label>
						<input 
							type="text"
							bind:value={currentEditUser.name}
							class="form-input"
						/>
					</div>
					<div class="form-group">
						<label class="form-label">用户名</label>
						<input 
							type="text"
							bind:value={currentEditUser.username}
							class="form-input"
							readonly={!canPerformAction()}
						/>
					</div>
					<div class="form-group">
						<label class="form-label">邮箱</label>
						<input 
							type="email"
							bind:value={currentEditUser.email}
							class="form-input"
						/>
					</div>
					<div class="form-group">
						<label class="form-label">角色</label>
						<select 
							bind:value={currentEditUser.role}
							class="form-select"
							disabled={!canPerformAction()}
						>
							{#each roleOptions as option}
								<option value={option.value}>{option.label}</option>
							{/each}
						</select>
					</div>
				</div>
				<div class="modal-footer">
					<button class="cancel-button" on:click={closeEditModal}>取消</button>
					{#if canPerformAction()}
						<button class="save-button" on:click={saveEditUser}>保存</button>
					{/if}
				</div>
			</div>
		</div>
	{/if}
	
	<!-- 添加用户模态框 -->
	{#if isAddModalOpen}
		<div class="modal-overlay" on:click={closeAddModal}>
			<div class="modal" on:click|stopPropagation>
				<div class="modal-header">
					<h2>添加用户</h2>
					<button class="close-button" on:click={closeAddModal}>×</button>
				</div>
				<div class="modal-body">
					<div class="form-group">
						<label class="form-label">姓名</label>
						<input 
							type="text"
							bind:value={newUser.name}
							class="form-input"
						/>
					</div>
					<div class="form-group">
						<label class="form-label">用户名</label>
						<input 
							type="text"
							bind:value={newUser.username}
							class="form-input"
						/>
					</div>
					<div class="form-group">
						<label class="form-label">邮箱</label>
						<input 
							type="email"
							bind:value={newUser.email}
							class="form-input"
						/>
					</div>
					<div class="form-group">
						<label class="form-label">密码</label>
						<input 
							type="password"
							bind:value={newUser.password}
							class="form-input"
						/>
					</div>
					<div class="form-group">
						<label class="form-label">角色</label>
						<select 
							bind:value={newUser.role}
							class="form-select"
						>
							{#each roleOptions as option}
								<option value={option.value}>{option.label}</option>
							{/each}
						</select>
					</div>
				</div>
				<div class="modal-footer">
					<button class="cancel-button" on:click={closeAddModal}>取消</button>
					<button class="save-button" on:click={addNewUser}>添加</button>
				</div>
			</div>
		</div>
	{/if}
</div>

<style>
	.people-management {
		max-width: 1200px;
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
	
	.search-and-actions {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1.5rem;
	}
	
	.search-container {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
	
	.search-input {
		padding: 0.5rem 0.75rem;
		border: 1px solid #d1d5db;
		border-radius: 0.375rem;
		font-size: 0.875rem;
		transition: border-color 0.2s;
		width: 300px;
	}
	
	.search-input:focus {
		outline: none;
		border-color: #3b82f6;
		box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
	}
	
	.search-button {
		background-color: #3b82f6;
		color: white;
		border: none;
		border-radius: 0.375rem;
		padding: 0.5rem 0.75rem;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	
	.search-button:hover {
		background-color: #2563eb;
	}
	
	.add-user-button {
		background-color: #10b981;
		color: white;
		border: none;
		border-radius: 0.375rem;
		padding: 0.5rem 1rem;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	
	.add-user-button:hover {
		background-color: #059669;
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
	
	.users-table-container {
		overflow-x: auto;
		background-color: white;
		border-radius: 0.375rem;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
	}
	
	.users-table {
		width: 100%;
		border-collapse: separate;
		border-spacing: 0;
	}
	
	.users-table th,
	.users-table td {
		padding: 1rem;
		text-align: left;
		border-bottom: 1px solid #f1f5f9;
	}
	
	.users-table th {
		background-color: #f8fafc;
		font-weight: 600;
		color: #334155;
		white-space: nowrap;
	}
	
	.users-table tr:last-child td {
		border-bottom: none;
	}
	
	.users-table tr:hover {
		background-color: #f8fafc;
	}
	
	.role-badge {
		padding: 0.25rem 0.5rem;
		border-radius: 9999px;
		font-size: 0.75rem;
		font-weight: 500;
		white-space: nowrap;
	}
	
	.role-badge.admin {
		background-color: #fef3c7;
		color: #92400e;
	}
	
	.role-badge.user {
		background-color: #dbeafe;
		color: #1e40af;
	}
	
	.edit-button {
		background-color: #f59e0b;
		color: white;
		border: none;
		border-radius: 0.375rem;
		padding: 0.375rem 0.75rem;
		cursor: pointer;
		transition: background-color 0.2s;
		margin-right: 0.5rem;
	}
	
	.edit-button:hover {
		background-color: #d97706;
	}
	
	.delete-button {
		background-color: #ef4444;
		color: white;
		border: none;
		border-radius: 0.375rem;
		padding: 0.375rem 0.75rem;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	
	.delete-button:hover {
		background-color: #dc2626;
	}
	
	.view-button {
		background-color: #64748b;
		color: white;
		border: none;
		border-radius: 0.375rem;
		padding: 0.375rem 0.75rem;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	
	.view-button:hover {
		background-color: #475569;
	}
	
	/* 模态框样式 */
	.modal-overlay {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-color: rgba(0, 0, 0, 0.5);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 100;
	}
	
	.modal {
		background-color: white;
		border-radius: 0.5rem;
		box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
		width: 100%;
		max-width: 500px;
	}
	
	.modal-header {
		padding: 1.5rem;
		border-bottom: 1px solid #e5e7eb;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	
	.modal-header h2 {
		font-size: 1.25rem;
		font-weight: 600;
		margin: 0;
	}
	
	.close-button {
		background: none;
		border: none;
		font-size: 1.5rem;
		cursor: pointer;
		color: #6b7280;
		padding: 0;
		width: 30px;
		height: 30px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	
	.close-button:hover {
		color: #374151;
	}
	
	.modal-body {
		padding: 1.5rem;
	}
	
	.modal-footer {
		padding: 1.5rem;
		border-top: 1px solid #e5e7eb;
		display: flex;
		justify-content: flex-end;
		gap: 0.5rem;
	}
	
	.form-group {
		margin-bottom: 1.5rem;
	}
	
	.form-label {
		display: block;
		font-weight: 500;
		color: #374151;
		margin-bottom: 0.5rem;
	}
	
	.form-input,
	.form-select {
		width: 100%;
		padding: 0.5rem 0.75rem;
		border: 1px solid #d1d5db;
		border-radius: 0.375rem;
		font-size: 0.875rem;
		transition: border-color 0.2s;
	}
	
	.form-input:focus,
	.form-select:focus {
		outline: none;
		border-color: #3b82f6;
		box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
	}
	
	.cancel-button {
		background-color: #f3f4f6;
		color: #374151;
		border: none;
		border-radius: 0.375rem;
		padding: 0.5rem 1rem;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	
	.cancel-button:hover {
		background-color: #e5e7eb;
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
	
	/* 响应式设计 */
	@media (max-width: 768px) {
		.search-and-actions {
			flex-direction: column;
			align-items: stretch;
			gap: 1rem;
		}
		
		.search-input {
			width: auto;
		}
		
		.users-table th,
		.users-table td {
			padding: 0.75rem 0.5rem;
		}
	}
</style>