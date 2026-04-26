<script lang="ts">
	import { Slider } from '@skeletonlabs/skeleton-svelte';
	import { selectValue } from '$lib/shared/toolState.svelte';
	import { Menu, Portal } from '@skeletonlabs/skeleton-svelte';

	let colors = [
		{
			name: 'black',
			hex: '#000000',
			tailwindClass: 'bg-black'
		},
		{
			name: 'yellow',
			hex: '#ffb300',
			tailwindClass: 'bg-yellow-400'
		},

		{
			name: 'sky',
			hex: '#0ea5e9',
			tailwindClass: 'bg-sky-400'
		},

		{
			name: 'red',
			hex: '#ef4444',
			tailwindClass: 'bg-red-400'
		},
		{
			name: 'green',
			hex: '#22c55e',
			tailwindClass: 'bg-green-400'
		}
	];

	let tailwindClass = $state('bg-black');

	let colorBtns = colors.map((btn) => {
		return {
			id: crypto.randomUUID(),
			name: btn.name,
			hex: btn.hex,
			tailwindClass: btn.tailwindClass
		};
	});
</script>

<footer
	class="footer-glass mx-auto flex max-w-2xs gap-2 border-2 border-black text-black dark:text-white"
>
	<Menu>
		<Menu.Trigger class="btn rounded-full {tailwindClass}"></Menu.Trigger>
		<Portal>
			<Menu.Positioner>
				<Menu.Content>
					{#each colorBtns as btn (btn.id)}
						<Menu.Item value={btn.id}>
							<Menu.ItemText class="flex items-center gap-2 capitalize"
								><button
									title={btn.name}
									onclick={() => {
										selectValue.color = btn.hex;
										tailwindClass = btn.tailwindClass;
									}}
									class="h-6 w-6 rounded-full"
									style="background-color: {btn.hex}"
								>
								</button>
								{btn.name}
							</Menu.ItemText>
						</Menu.Item>
					{/each}
				</Menu.Content>
			</Menu.Positioner>
		</Portal>
	</Menu>

	<Slider
		defaultValue={[50]}
		value={[selectValue.size]}
		onValueChange={(e) => console.log((selectValue.size = e.value[0]))}
		max={50}
		step={1}
	>
		<Slider.Control>
			<Slider.Track class="bg-primary-50-950">
				<Slider.Range class="bg-primary-500" />
			</Slider.Track>
			<Slider.Thumb index={0} class="ring-primary-500">
				<Slider.HiddenInput />
			</Slider.Thumb>
		</Slider.Control>
	</Slider>
</footer>

<style>
	.footer-glass {
		background-color: rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);

		/*border: 1px solid rgba(255, 255, 255, 0.2);
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);*/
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
