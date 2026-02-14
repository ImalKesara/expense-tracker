<script lang="ts">
	import { authClient } from '$lib/auth/client/auth-client';
	import Google from '$lib/icons/Google.svelte';
	import { superForm } from 'sveltekit-superforms';
	async function signInWithGoogle() {
		await authClient.signIn.social({
			provider: 'google'
		});
	}

	let { data } = $props();
	const { form, errors, enhance } = superForm(data.form);
</script>

<div class="container">
	<form action="?/login" method="POST" use:enhance>
		<fieldset class="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
			<legend class="fieldset-legend">Login</legend>

			<label class="label" for="email">Email</label>
			<input type="email" class="input" placeholder="Email" name="email" bind:value={$form.email} />
			{#if $errors.email}<span class="text-error">{$errors.email}</span>{/if}

			<label class="label" for="password">Password</label>
			<input
				type="password"
				class="input"
				placeholder="Password"
				name="password"
				bind:value={$form.password}
			/>

			{#if $errors.password}<span class="text-error">{$errors.password}</span>{/if}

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
