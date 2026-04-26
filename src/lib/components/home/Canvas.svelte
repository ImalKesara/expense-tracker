<script lang="ts">
	import { selectValue } from '$lib/shared/toolState.svelte';
	let canvas = $state() as HTMLCanvasElement;
	let ctx: CanvasRenderingContext2D;
	let isDrawing = $state(false);

	interface Coords {
		x: number;
		y: number;
	}

	let coords: Coords = $state({
		x: 0,
		y: 0
	});

	function resize() {
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight;
	}

	function handleMouseDown(event: MouseEvent) {
		isDrawing = true;
		coords = {
			x: event.offsetX,
			y: event.offsetY
		};

		ctx.beginPath();
		ctx.lineCap = 'round';
		ctx.lineJoin = 'round';
		ctx.fill();
	}

	function handleMouseMove(event: MouseEvent) {
		if (!isDrawing) return;
		let prevCoords = coords;
		coords = {
			x: event.offsetX,
			y: event.offsetY
		};

		ctx.beginPath();
		ctx.strokeStyle = selectValue.color ?? 'black';
		ctx.lineWidth = selectValue.size;
		ctx.lineCap = 'round';
		ctx.moveTo(prevCoords.x, prevCoords.y);
		ctx.lineTo(coords.x, coords.y);
		ctx.stroke();
	}

	function handleMouseUp() {
		isDrawing = false;
		coords = { x: 0, y: 0 };
	}

	$effect(() => {
		ctx = canvas.getContext('2d');
		resize();
	});
</script>

<svelte:window onresize={resize} />

<section id="canva">
	<canvas
		id="canvas"
		class="dot"
		bind:this={canvas}
		onmousedown={handleMouseDown}
		onmousemove={handleMouseMove}
		onmouseup={handleMouseUp}
	></canvas>
</section>

<style>
	#canvas {
		width: 100%;
		height: 100%;
	}

	.dot {
		position: absolute;
		inset: 0;
		height: 100%;
		width: 100%;
		background-image: radial-gradient(#f0fdf4 1px, transparent 1px);
		background-size: 25px 25px;
	}
</style>
