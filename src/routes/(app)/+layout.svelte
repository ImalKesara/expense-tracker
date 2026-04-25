<script lang="ts">
	import Footer from '$lib/components/home/Footer.svelte';
	import Header from '$lib/components/home/Header.svelte';
	let { children } = $props();
</script>

<Header />
{@render children()}
<Footer />
