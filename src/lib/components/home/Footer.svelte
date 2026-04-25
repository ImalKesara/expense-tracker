<script lang="ts">
</script>

<footer class="footer-glass mx-auto max-w-2xs border-2 border-black text-black dark:text-white">
	<div class="footer-links h-6 w-6 rounded-full bg-amber-500"></div>
	<div class="footer-links h-6 w-6 rounded-full bg-red-500"></div>
	<div class="footer-links h-6 w-6 rounded-full bg-blue-400"></div>
	<div class="footer-links h-6 w-6 rounded-full bg-green-500"></div>
</footer>

<style>
	.footer-glass {
		background-color: rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);

		/*border: 1px solid rgba(255, 255, 255, 0.2);*/
		/*box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);*/
		border-radius: 50px;
		position: fixed;
		bottom: 20px;
		left: 0;
		right: 0;
		z-index: 100;

		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10px 25px;
		font-size: 0.85rem;
	}
</style>
