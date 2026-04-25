<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children, class: className }: { children: Snippet; class?: string } = $props();
</script>

<div class="card preset-outlined-error-500 p-4 {className}">
	{@render children?.()}
</div>
