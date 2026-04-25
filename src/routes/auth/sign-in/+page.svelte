<script lang="ts">
	import { enhance } from '$app/forms';
	import { authClient } from '$lib/auth/client/auth-client';
	import Button from '$lib/components/ui/button/Button.svelte';
	import Card from '$lib/components/ui/card/Card.svelte';
	import Google from '$lib/icons/Google.svelte';

	async function signInWithGoogle() {
		await authClient.signIn.social({
			provider: 'google'
		});
	}

	let { form } = $props();
</script>

<svelte:head>
	<title>Sign-In</title>
</svelte:head>

<div class="container">
	<Card class="flex w-lg flex-col gap-2">
		<form method="POST" use:enhance>
			<label class="label">
				<span class="label-text">Email</span>
				<input class="input" type="text" placeholder="Email address" />
			</label>

			<label class="label">
				<span class="label-text">Password</span>
				<input class="input" type="text" placeholder="Password" />
			</label>

			{#if form?.errors?.error}
				<span class="text-error">{form?.errors?.error}</span>
			{/if}
		</form>

		<hr class="hr" />

		<Button className="btn-primary btn w-full text-center" onclick={signInWithGoogle}>
			<Google width="20" height="20" />
			Login with Google
		</Button>
	</Card>
</div>

<style>
	.container {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 100vh;
	}
</style>
