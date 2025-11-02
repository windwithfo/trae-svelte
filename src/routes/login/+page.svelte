<script>
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	
	let email = '';
	let password = '';
	let loading = false;
	let errorMessage = '';
	
	async function handleLogin() {
		if (!email || !password) {
			errorMessage = '请填写所有字段';
			return;
		}
		
		loading = true;
		errorMessage = '';
		
		try {
			const response = await fetch('/api/auth/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ email, password })
			});
			
			const result = await response.json();
			
			if (result.success) {
				// 存储用户信息和token到localStorage
				localStorage.setItem('user', JSON.stringify(result.data.user));
				localStorage.setItem('token', result.data.token);
				
				// 跳转到首页
				goto('/');
			} else {
				errorMessage = result.message || '登录失败';
			}
		} catch (error) {
			console.error('登录请求错误:', error);
			errorMessage = '网络错误，请稍后重试';
		} finally {
			loading = false;
		}
	}
	
	function handleKeyPress(event) {
		if (event.key === 'Enter') {
			handleLogin();
		}
	}
	
	// 如果用户已登录，自动跳转到首页
	$: if (typeof window !== 'undefined') {
		const user = localStorage.getItem('user');
		if (user && $page.url.pathname === '/login') {
			goto('/');
		}
	}
</script>

<div class="login-container">
	<div class="login-wrapper">
		<div class="login-paper">
			<h2 class="text-2xl font-bold text-center mb-6">
				登录到 Trae
			</h2>
			
			<div class="mb-4">
				<label for="email" class="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
				<input 
					type="email" 
					id="email"
					placeholder="请输入您的邮箱" 
					required
					bind:value={email}
					on:keypress={handleKeyPress}
					class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
				/>
			</div>
			
			<div class="mb-6">
				<label for="password" class="block text-sm font-medium text-gray-700 mb-1">密码</label>
				<input 
					type="password" 
					id="password"
					placeholder="请输入您的密码" 
					required
					bind:value={password}
					on:keypress={handleKeyPress}
					class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
				/>
			</div>
			
			{#if errorMessage}
				<div class="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
					<p class="text-red-700 text-sm">{errorMessage}</p>
				</div>
			{/if}
			
			<button 
				on:click={handleLogin}
				disabled={loading}
				class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
			>
				{loading ? '登录中...' : '登录'}
			</button>
			
			<div class="mt-4 text-center">
				<p class="text-sm text-gray-600">
					还没有账号？ <a href="/register" class="text-blue-600 hover:text-blue-800">立即注册</a>
				</p>
			</div>
		</div>
	</div>
</div>

<style>
	.login-container {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 100vh;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		padding: 1rem;
	}
	
	.login-wrapper {
		width: 100%;
		max-width: 400px;
	}
	
	.login-paper {
		background: white;
		padding: 2rem;
		border-radius: 0.5rem;
		box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
	}
	
	@media (max-width: 480px) {
		.login-paper {
			padding: 1.5rem;
		}
	}
</style>