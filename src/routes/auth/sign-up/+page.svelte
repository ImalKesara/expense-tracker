<script lang="ts">
	import { enhance } from '$app/forms';
	import { authClient } from '$lib/auth/client/auth-client';
	import { CircleCheck, Check } from 'lucide-svelte';
	import Google from '$lib/icons/Google.svelte';
	async function signUpWithGoogle() {
		await authClient.signIn.social({
			provider: 'google'
		});
	}

	const { form } = $props();

	let formData = $state({
		password: '',
		confirmPassword: ''
	});

	const passwordRequirements = [
		{
			id: 1,
			label: 'Password must be at least 8 characters',
			isValid: (val: string) => val.length >= 8
		},
		{ id: 2, label: 'Must include an number', isValid: (val: string) => /\d/.test(val) },
		{
			id: 3,
			label: 'Must include an uppercase letter',
			isValid: (val: string) => /[A-Z]/.test(val)
		},
		{
			id: 4,
			label: 'Must include an lower letter',
			isValid: (val: string) => /[a-z]/.test(val)
		}
	];

	const isPasswordValid = $derived(
		passwordRequirements.every((valid) => valid.isValid(formData.password))
	);
</script>

<svelte:head>
	<title>Sign-Up</title>
</svelte:head>

<div class="container">
	<form method="POST" use:enhance>
		<fieldset class="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
			<legend class="fieldset-legend">Sign Up</legend>

			<!-- Username -->

			<label class="label" for="username">Username</label>
			<input
				type="text"
				class="input {form?.errors?.username ? 'input-error' : ''}"
				placeholder="Username"
				name="username"
				value={form?.data?.username}
			/>

			{#if form?.errors?.username}
				<span class="pl-5 text-error">{form?.errors?.username}</span>
			{/if}

			<!-- Email -->

			<label class="label" for="email">Email</label>
			<input
				type="email"
				class="input {form?.errors?.email ? 'input-error' : ''}"
				placeholder="Email"
				name="email"
				value={form?.data?.email}
			/>

			{#if form?.errors?.email}
				<span class="pl-5 text-error">{form?.errors?.email}</span>
			{/if}

			<!-- Password -->

			<label class="label" for="password">Password</label>
			<input
				type="password"
				class="input {form?.errors?.password ? 'input-error' : ''} {isPasswordValid
					? 'input-success'
					: ''}"
				placeholder="Password"
				name="password"
				bind:value={formData.password}
			/>

			{#if form?.errors?.password}
				<div class="mt-2 text-xs">
					<p class="mb-1 font-semibold opacity-70">Password must contain:</p>
					<ul class="flex flex-col gap-1 pl-3">
						{#each passwordRequirements as req (req.id)}
							{@const isMet = req.isValid(formData.password)}
							<li class="flex items-center gap-2 {isMet ? 'text-success' : 'text-base-content/50'}">
								{#if isMet}
									<Check size="16" />
								{:else}
									<CircleCheck size="16" />
								{/if}
								<span>{req.label}</span>
							</li>
						{/each}
					</ul>
				</div>
			{/if}

			<!-- Confirm Password -->

			<label class="label" for="confirmPassword">Confirm Password</label>
			<input
				type="password"
				class="input {formData.confirmPassword != formData.password
					? 'input-error'
					: formData.password.length < 1 && formData.confirmPassword.length < 1
						? ''
						: 'input-success'}"
				placeholder="Confirm password"
				name="confirmPassword"
				bind:value={formData.confirmPassword}
			/>

			{#if formData.password != formData.confirmPassword}
				<span class="pl-5 text-error">Password does not match</span>
			{/if}

			<button class="btn mt-4 btn-primary" type="submit">Sign Up</button>
		</fieldset>

		<div class="divider">OR</div>

		<button type="button" class="btn w-full text-center btn-primary" onclick={signUpWithGoogle}>
			<Google width="20" height="20" />
			Continue with Google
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
