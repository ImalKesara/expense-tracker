<script lang="ts">
	import { authClient } from '$lib/auth-client';
	const session = authClient.useSession();
	async function signOut() {
		await authClient.signOut();
		goto('/');
	}
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

{#if $session.data}
	<div>
		<p>
			{$session.data.user.name}
		</p>
		<button onclick={signOut}> Sign Out </button>
	</div>
{/if}
