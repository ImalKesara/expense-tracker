<script lang="ts">
	import { authClient } from '$lib/auth-client';
	import Google from '$lib/icons/Google.svelte';
	async function signUpWithGoogle() {
		await authClient.signIn.social({
			provider: 'google'
		});
	}
</script>

<div class="container">
	<form action="">
		<fieldset class="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
			<legend class="fieldset-legend">Sign Up</legend>

			<label class="label">Email</label>
			<input type="email" class="input" placeholder="Email" />

			<label class="label">Password</label>
			<input type="password" class="input" placeholder="Password" />

			<label class="label">Confirm Password</label>
			<input type="password" class="input" placeholder="Password" />

			<button class="btn mt-4 btn-primary">Sign Up</button>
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
