<script lang="ts">
	import { onMount } from 'svelte';

	let canvas = $state() as HTMLCanvasElement;

	function draw() {
		const ctx = canvas.getContext('2d');
		if (ctx) {
			ctx.strokeRect(2, 2, 10, 10);
			ctx.fillRect(7, 7, 1, 1);
		}
	}

	onMount(() => {
		draw();
	});
</script>

<canvas id="canvas" width="100%" height="100%" bind:this={canvas}> </canvas>

<style>
	#canvas {
		margin: 5px;
		width: 100%;
		height: 100vh;
		border: 1px solid black;
	}
</style>
