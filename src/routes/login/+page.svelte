<script lang="ts">
</script>

<form action="?/login" method="POST">
	<fieldset class="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
		<legend class="fieldset-legend">Login</legend>

		<label class="label">Email</label>
		<input type="email" class="input" placeholder="Email" name="email" />

		<label class="label">Password</label>
		<input type="password" class="input" placeholder="Password" name="password" />

		<button class="btn mt-4 btn-neutral">Login</button>
	</fieldset>
</form>
