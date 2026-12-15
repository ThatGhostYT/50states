<script lang="ts">
	import type { CarouselComponentProps } from '$lib/types';

	const { imgs, hideDots = false, timer = false }: CarouselComponentProps = $props();

	let index = $state(0);
	let resetKey = $state(0);
	let { src, alt } = $derived(imgs[index]);

	function previous() {
		index = index > 0 ? index - 1 : imgs.length - 1;
		resetKey++;
	}

	function next() {
		index = index < imgs.length - 1 ? index + 1 : 0;
		resetKey++;
	}

	$effect(() => {
		if (!timer) return;

		resetKey;

		const interval = setInterval(next, 5000);

		return () => clearInterval(interval);
	});
</script>

<div class="carousel">
	<img {src} alt={alt ?? `Image #${index + 1}`} loading="lazy" decoding="async" />
	<div class="buttons-container">
		<button class="button" aria-label="Previous" onclick={previous}>
			<i class="fa-solid fa-arrow-left"></i>
		</button>
		{#if !hideDots}
			<div class="dots">
				{#each imgs as img, i (img.src)}
					<button
						class="dot"
						class:selected={i === index}
						aria-label="Image #{i + 1}"
						onclick={() => {
							index = i;
							resetKey++;
						}}
					></button>
				{/each}
			</div>
		{/if}
		<button class="button" aria-label="Next" onclick={next}>
			<i class="fa-solid fa-arrow-right"></i>
		</button>
	</div>
</div>

<style lang="scss">
	.carousel {
		width: min(22rem, 100%);
		flex-shrink: 0;

		img {
			aspect-ratio: 1/1;
			width: 100%;
			height: auto;
			display: block;
			object-fit: cover;
			border-radius: 20px;
		}

		.buttons-container {
			width: 100%;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 0.75rem 0.25rem 0;

			button {
				border-radius: 100%;
				background-color: #d8d2c4;
				border: none;
				cursor: pointer;

				&:hover {
					background-color: var(--teal);
				}
			}

			.button {
				width: 48px;
				height: 48px;
				min-width: 48px;
				font-size: 1.1rem;
				color: var(--teal);

				&:hover {
					color: #fff;
				}
			}

			.dots {
				display: flex;
				align-items: center;
				justify-content: center;
				gap: 0.5rem;

				.dot {
					width: 14px;
					height: 14px;
					padding: 0;

					&.selected {
						background-color: var(--orange);
						transform: scale(1.25);
					}
				}
			}
		}
	}
</style>
