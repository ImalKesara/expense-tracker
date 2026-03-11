<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { authClient } from '$lib/auth/client/auth-client';
	import Canvas from '$lib/components/home/Canvas.svelte';

	const session = authClient.useSession();
	async function signOut() {
		await authClient.signOut();
		goto(resolve('/auth/sign-in'));
	}
</script>

<Canvas />
