<script lang="ts">
	import { authClient } from '$lib/auth-client';
	import Google from '$lib/icons/Google.svelte';
	import SuperDebug, { superForm } from 'sveltekit-superforms';
	async function signUpWithGoogle() {
		await authClient.signIn.social({
			provider: 'google'
		});
	}
	let { data } = $props();
	const { form, errors, enhance, message } = superForm(data.form);
</script>

<div class="container">
	<form action="?/signup" method="POST" use:enhance>
		<fieldset class="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
			<legend class="fieldset-legend">Sign Up</legend>

			<label class="label" for="username">Username</label>
			<input
				type="text"
				class="input"
				placeholder="Username"
				name="username"
				bind:value={$form.username}
			/>
			{#if $errors.username}<span class="text-error">{$errors.username}</span>{/if}

			<label class="label" for="email">Email</label>
			<input type="email" class="input" placeholder="Email" name="email" bind:value={$form.email} />
			{#if $errors.email}<span class="text-error">{$errors.email}</span>{/if}

			<label class="label" for="password">Password</label>
			<input
				type="password"
				class="input"
				placeholder="Password"
				bind:value={$form.password}
				name="password"
			/>
			{#if $errors.email}<span class="text-error">{$errors.password}</span>{/if}

			<label class="label" for="confirmPassword">Confirm Password</label>
			<input
				type="password"
				class="input"
				placeholder="Password"
				bind:value={$form.confirmPassword}
				name="confirmPassword"
			/>
			{#if $errors.email}<span class="text-error">{$errors.confirmPassword}</span>{/if}

			<button class="btn mt-4 btn-primary" type="submit">Sign Up</button>
		</fieldset>

		<div class="divider">OR</div>
		<button type="button" class="btn w-full text-center btn-primary" onclick={signUpWithGoogle}>
			<Google width="20" height="20" />
			Continue with Google
		</button>
	</form>
</div>

<SuperDebug data={$form} />

<style>
	.container {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 100vh;
	}
</style>
