<script lang="ts">
	import { enhance } from '$app/forms';
	import { authClient } from '$lib/auth/client/auth-client';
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
	<form method="POST" use:enhance>
		<fieldset class="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
			<legend class="fieldset-legend">Login</legend>

			<label class="label" for="email">Email</label>
			<input type="email" class="input" placeholder="Email" name="email" />

			<label class="label" for="password">Password</label>
			<input type="password" class="input" placeholder="Password" name="password" />

			{#if form?.errors?.error}
				<div class="mt-1 rounded-full bg-error/10 p-3">
					<span class="text-error">{form?.errors?.error}</span>
				</div>
			{/if}
			<button class="btn mt-4" type="submit">Login</button>
		</fieldset>
		<div class="divider">OR</div>
		<button type="button" class="btn w-full text-center btn-primary" onclick={signInWithGoogle}>
			<Google width="20" height="20" />
			Login with Google
		</button>
	</form>
</div>

<style>
	.container {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 100vh;
	}
</style>
