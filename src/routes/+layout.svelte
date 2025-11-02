<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import AdminLayout from '$lib/components/AdminLayout.svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	
	let { children } = $props();
	
	// 使用Svelte 5 runes模式
	let isAuthenticated = $state(false);
	
	// 监听页面变化，重新检查认证状态
	$effect(() => {
		if (typeof window !== 'undefined') {
			const user = localStorage.getItem('user');
			const token = localStorage.getItem('token');
			isAuthenticated = !!(user && token);
			
			// 如果用户未登录且当前页面不是登录页面，跳转到登录页面
			if (!isAuthenticated && $page.url.pathname !== '/login') {
				goto('/login');
			}
		}
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Trae</title>
</svelte:head>

{#if isAuthenticated}
	<AdminLayout>
		{@render children()}
	</AdminLayout>
{:else}
	{@render children()}
{/if}
