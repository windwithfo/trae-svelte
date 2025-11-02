<script>
	import Sidebar from './Sidebar.svelte';
	import Header from './Header.svelte';
	
	let { children } = $props();
</script>

<div class="admin-layout">
	<Sidebar />
	<Header />
	
	<main class="main-content">
		<div class="content-wrapper">
			{@render children()}
		</div>
	</main>
</div>

<style>
	.admin-layout {
		display: flex;
		min-height: 100vh;
		background: #f8fafc;
	}
	
	.main-content {
		flex: 1;
		margin-left: 250px;
		margin-top: 64px;
		min-height: calc(100vh - 64px);
	}
	
	.content-wrapper {
		padding: 1.5rem;
		max-width: 1200px;
		margin: 0 auto;
	}
	
	@media (max-width: 768px) {
		.main-content {
			margin-left: 0;
		}
		
		.content-wrapper {
			padding: 1rem;
		}
	}
</style>