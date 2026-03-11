<script lang="ts">
	import { Button } from '$lib/components/ui/button/index.js';
	import { Menu } from 'lucide-svelte';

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

<section id="canva">
	<Button
		variant="outline"
		size="icon"
		aria-label="Submit"
		class="radius absolute top-5 left-5 z-10"
	>
		<Menu />
	</Button>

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
		background-image: radial-gradient(#e5e7eb 1px, transparent 1px);
		background-size: 25px 25px;
	}
</style>
