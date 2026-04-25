<script lang="ts">
	import { Button } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props {
		children: Snippet;
		className?: string;
	}

	let { children, className, ...rest }: HTMLButtonAttributes & Props = $props();
</script>

<Button.Root
	{...rest}
	class="{className} rounded-input bg-dark text-background shadow-mini hover:bg-dark/95 btn
	inline-flex h-10 items-center justify-center preset-filled-secondary-500
	px-[21px] text-[15px] font-semibold
	active:scale-[0.98] active:transition-all
	"
>
	{@render children?.()}
</Button.Root>
