<script>
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	
	let user = {
		name: '访客',
		email: '未登录',
		avatar: '👤',
		role: '未登录',
		department: '未设置',
		phone: '未设置',
		joinDate: '未设置'
	};
	
	let editMode = false;
	let tempUser = { ...user };
	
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
					email: parsedUser.email || '未设置',
					avatar: parsedUser.avatar || '👤',
					role: parsedUser.role === 'admin' ? '管理员' : '普通用户',
					department: parsedUser.department || '未设置',
					phone: parsedUser.phone || '未设置',
					joinDate: parsedUser.createdAt ? new Date(parsedUser.createdAt).toLocaleDateString('zh-CN') : '未设置'
				};
				tempUser = { ...user };
			} else {
				// 如果未登录，跳转到登录页面
				goto('/login');
			}
		}
	});
	
	function enableEdit() {
		editMode = true;
		tempUser = { ...user };
	}
	
	function saveProfile() {
		user = { ...tempUser };
		editMode = false;
		
		// 更新localStorage中的用户信息
		if (typeof window !== 'undefined') {
			const userData = localStorage.getItem('user');
			if (userData) {
				const parsedUser = JSON.parse(userData);
				const updatedUser = {
					...parsedUser,
					name: user.name,
					phone: user.phone,
					department: user.department
				};
				localStorage.setItem('user', JSON.stringify(updatedUser));
			}
		}
		
		alert('个人信息已更新');
	}
	
	function cancelEdit() {
		editMode = false;
		tempUser = { ...user };
	}
	
	function handleAvatarChange() {
		// 模拟头像上传
		alert('头像上传功能开发中');
	}
	
	function handleChangePassword() {
		alert('修改密码功能开发中');
	}
	
	function handleTwoFactorAuth() {
		alert('两步验证功能开发中');
	}
	
	function handleLoginHistory() {
		alert('登录记录功能开发中');
	}
</script>

<div class="profile-page">
	<div class="profile-header">
		<h1 class="page-title">个人中心</h1>
		<p class="page-description">管理您的个人信息和账户设置</p>
	</div>
	
	<div class="profile-content">
		<div class="profile-card">
			<div class="avatar-section">
				<div class="avatar-display">
					{#if user.avatar && user.avatar !== '👤'}
						<img 
							class="avatar" 
							src={user.avatar} 
							alt="用户头像"
							onerror={(e) => e.target.src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' width='64' height='64'><circle cx='32' cy='32' r='32' fill='%23ccc'/></svg>`}
						/>
					{:else}
						<span class="avatar">{user.avatar}</span>
					{/if}
					{#if editMode}
						<button class="avatar-change-btn" on:click={handleAvatarChange}>
							更换头像
						</button>
					{/if}
				</div>
				<div class="avatar-info">
					<h2 class="user-name">{user.name}</h2>
					<p class="user-role">{user.role}</p>
				</div>
			</div>
			
			<div class="profile-form">
				<div class="form-group">
					<label class="form-label">姓名</label>
					{#if editMode}
						<input 
							type="text" 
							bind:value={tempUser.name}
							class="form-input"
							placeholder="请输入姓名"
						/>
					{:else}
						<div class="form-value">{user.name}</div>
					{/if}
				</div>
				
				<div class="form-group">
					<label class="form-label">邮箱</label>
					{#if editMode}
						<input 
							type="email" 
							bind:value={tempUser.email}
							class="form-input"
							placeholder="请输入邮箱"
						/>
					{:else}
						<div class="form-value">{user.email}</div>
					{/if}
				</div>
				
				<div class="form-group">
					<label class="form-label">手机号</label>
					{#if editMode}
						<input 
							type="tel" 
							bind:value={tempUser.phone}
							class="form-input"
							placeholder="请输入手机号"
						/>
					{:else}
						<div class="form-value">{user.phone}</div>
					{/if}
				</div>
				
				<div class="form-group">
					<label class="form-label">部门</label>
					{#if editMode}
						<input 
							type="text" 
							bind:value={tempUser.department}
							class="form-input"
							placeholder="请输入部门"
						/>
					{:else}
						<div class="form-value">{user.department}</div>
					{/if}
				</div>
				
				<div class="form-group">
					<label class="form-label">入职日期</label>
					<div class="form-value">{user.joinDate}</div>
				</div>
				
				<div class="form-actions">
					{#if editMode}
						<button class="btn-primary" on:click={saveProfile}>
							保存修改
						</button>
						<button class="btn-secondary" on:click={cancelEdit}>
							取消
						</button>
					{:else}
						<button class="btn-primary" on:click={enableEdit}>
							编辑信息
						</button>
					{/if}
				</div>
			</div>
		</div>
		
		<div class="security-card">
			<h3 class="card-title">账户安全</h3>
			<div class="security-actions">
				<button class="security-btn" on:click={handleChangePassword}>
					<span class="btn-icon">🔒</span>
					<span class="btn-text">修改密码</span>
				</button>
				<button class="security-btn" on:click={handleTwoFactorAuth}>
					<span class="btn-icon">🔐</span>
					<span class="btn-text">两步验证</span>
				</button>
				<button class="security-btn" on:click={handleLoginHistory}>
					<span class="btn-icon">📊</span>
					<span class="btn-text">登录记录</span>
				</button>
			</div>
		</div>
	</div>
</div>

<style>
	.profile-page {
		max-width: 800px;
		margin: 0 auto;
	}
	
	.profile-header {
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
	
	.profile-content {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}
	
	.profile-card,
	.security-card {
		background: white;
		border-radius: 0.75rem;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
		padding: 1.5rem;
	}
	
	.avatar-section {
		display: flex;
		align-items: center;
		gap: 1rem;
		margin-bottom: 2rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid #f1f5f9;
	}
	
	.avatar-display {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
	}
	
	.avatar {
		font-size: 3rem;
		width: 80px;
		height: 80px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #f1f5f9;
		border-radius: 50%;
	}
	
	.avatar-change-btn {
		background: #3b82f6;
		color: white;
		border: none;
		padding: 0.375rem 0.75rem;
		border-radius: 0.375rem;
		font-size: 0.875rem;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	
	.avatar-change-btn:hover {
		background: #2563eb;
	}
	
	.avatar-info {
		flex: 1;
	}
	
	.user-name {
		font-size: 1.5rem;
		font-weight: 600;
		color: #1e293b;
		margin: 0 0 0.25rem 0;
	}
	
	.user-role {
		color: #64748b;
		margin: 0;
	}
	
	.profile-form {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}
	
	.form-group {
		display: grid;
		grid-template-columns: 120px 1fr;
		gap: 1rem;
		align-items: center;
	}
	
	.form-label {
		font-weight: 500;
		color: #374151;
	}
	
	.form-input {
		padding: 0.5rem 0.75rem;
		border: 1px solid #d1d5db;
		border-radius: 0.375rem;
		font-size: 0.875rem;
		transition: border-color 0.2s;
	}
	
	.form-input:focus {
		outline: none;
		border-color: #3b82f6;
		box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
	}
	
	.form-value {
		color: #1e293b;
		font-size: 0.875rem;
	}
	
	.form-actions {
		display: flex;
		gap: 0.75rem;
		margin-top: 1rem;
	}
	
	.btn-primary {
		background: #3b82f6;
		color: white;
		border: none;
		padding: 0.5rem 1rem;
		border-radius: 0.375rem;
		font-weight: 500;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	
	.btn-primary:hover {
		background: #2563eb;
	}
	
	.btn-secondary {
		background: #f1f5f9;
		color: #374151;
		border: none;
		padding: 0.5rem 1rem;
		border-radius: 0.375rem;
		font-weight: 500;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	
	.btn-secondary:hover {
		background: #e2e8f0;
	}
	
	.security-card {
		margin-top: 1rem;
	}
	
	.card-title {
		font-size: 1.125rem;
		font-weight: 600;
		color: #1e293b;
		margin: 0 0 1rem 0;
	}
	
	.security-actions {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 1rem;
	}
	
	.security-btn {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		background: #f8fafc;
		border: 1px solid #e2e8f0;
		padding: 1rem;
		border-radius: 0.5rem;
		cursor: pointer;
		transition: all 0.2s;
	}
	
	.security-btn:hover {
		background: #f1f5f9;
		border-color: #cbd5e1;
	}
	
	.btn-icon {
		font-size: 1.25rem;
	}
	
	.btn-text {
		font-weight: 500;
		color: #374151;
	}
	
	@media (max-width: 768px) {
		.form-group {
			grid-template-columns: 1fr;
			gap: 0.5rem;
		}
		
		.security-actions {
			grid-template-columns: 1fr;
		}
		
		.avatar-section {
			flex-direction: column;
			text-align: center;
		}
	}
</style>