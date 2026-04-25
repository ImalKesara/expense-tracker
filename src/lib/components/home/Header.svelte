<script lang="ts">
	import { resolve } from '$app/paths';
	import ThemeToggle from '../Theme-Toggle.svelte';
	import Button from '../ui/button/Button.svelte';
</script>

<nav
	class="navbar dark mx-auto flex max-w-xl items-center justify-between text-black dark:text-white"
>
	<div class="capitalize">
		<a href={resolve('/')}>Home</a>
		<Button>Upload</Button>
		<a href={resolve('/settings/')}>settings</a>
	</div>
	<div>
		<ThemeToggle />
	</div>
</nav>

<style>
	.navbar {
		background-color: rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);

		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 50px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

		z-index: 100;
		position: relative;
		margin-top: 20px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10px 25px;
	}

	.navbar a {
		text-decoration: none;
		padding: 10px 15px;
	}
</style>
