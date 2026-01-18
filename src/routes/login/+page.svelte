<script lang="ts">
	import { authClient } from '$lib/auth-client';
	import Google from '$lib/icons/Google.svelte';
	async function signInWithGoogle() {
		await authClient.signIn.social({
			provider: 'google'
		});
	}
</script>

<div class="container">
	<form action="?/login" method="POST">
		<fieldset class="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
			<legend class="fieldset-legend">Login</legend>

			<label class="label">Email</label>
			<input type="email" class="input" placeholder="Email" name="email" />

			<label class="label">Password</label>
			<input type="password" class="input" placeholder="Password" name="password" />

			<button class="btn mt-4">Login</button>
		</fieldset>
		<div class="divider">OR</div>
		<button type="button" class="btn w-full text-center btn-primary" onclick={signInWithGoogle}>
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
