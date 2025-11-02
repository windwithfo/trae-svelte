<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { isAuthenticated, checkAuth } from '$lib/stores/auth';
	import Header from '$lib/components/Header.svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import { onMount } from 'svelte';
	
	let { children } = $props();
	
	// Check authentication status on mount
	onMount(() => {
		const authenticated = checkAuth();
		if (!authenticated && $page.url.pathname !== '/login') {
			goto('/login');
		}
	});
	
	// Listen for changes to authentication status
	$: if (!$isAuthenticated && $page.url.pathname !== '/login') {
		goto('/login');
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Trae</title>
</svelte:head>

{#if $isAuthenticated}
	<Header />
	<Sidebar />
	<main class="main-content">
		<div class="content-wrapper">
			{@render children()}
		</div>
	</main>
{:else}
	<main class="main-content">
		<div class="content-wrapper">
			{@render children()}
		</div>
	</main>
{/if}
