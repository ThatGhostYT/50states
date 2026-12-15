<script lang="ts">
	import type { CardComponentProps } from '$lib/types';

	let {
		children,
		title,
		img,
		horizontal = false,
		button = false,
		subject = $bindable(''),
		message = $bindable('')
	}: CardComponentProps = $props();
</script>

<div class="card" class:horizontal>
	{#if img}
		<div class="image-container">
			<img src={img.src} alt={img.alt ?? 'Card Image'} loading="lazy" decoding="async" />
			{#if !horizontal}
				<h3 class="overlay">{title}</h3>
			{/if}
		</div>
	{/if}
	<div class="children-container">
		{#if horizontal}
			<h3>{title}</h3>
		{/if}
		{#if children}
			{@render children()}
		{/if}
		{#if button}
			{#if button.redirect}
				<a
					class="button"
					href={button.redirect}
					onclick={() => {
						subject = button.subject;
						message = button.message;
					}}
				>
					{button.label}
				</a>
			{:else}
				<button
					class="button"
					onclick={() => {
						subject = button.subject;
						message = button.message;
					}}
				>
					{button.label}
				</button>
			{/if}
		{/if}
	</div>
</div>

<style lang="scss">
	.card {
		display: grid;
		background-color: var(--cream);
		border-radius: 25px;
		overflow: hidden;
		box-shadow: 0 8px 24px rgba(20, 66, 77, 0.18);

		.image-container {
			aspect-ratio: 1/1;
			overflow: hidden;

			img {
				object-fit: cover;
			}
		}

		.children-container {
			color: var(--text-dark);
			display: flex;
			align-items: center;
			justify-content: center;
			flex-direction: column;
			padding: 1rem 1.25rem 1.25rem;
			text-align: center;

			h3 {
				color: var(--teal);
				margin: 0.25rem 0 0.5rem;
				font-size: 1.25rem;
			}

			.button {
				display: inline-flex;
				align-items: center;
				justify-content: center;
				min-height: 48px;
				min-width: 11rem;
				text-decoration: none;
				background-color: var(--orange);
				color: #fff;
				padding: 0.8rem 1.6rem;
				border-radius: 999px;
				border: none;
				cursor: pointer;
				font-weight: 800;
				font-size: 1rem;
				text-align: center;
				margin: 1rem 0 0.25rem;

				&:hover {
					text-decoration: none;
					filter: brightness(1.07);
				}
			}
		}

		&:not(.horizontal) {
			grid-template-rows: auto 1fr;
			width: min(20rem, 100%);

			.image-container {
				position: relative;
				width: 100%;

				.overlay {
					margin: 0;
					width: 100%;
					position: absolute;
					left: 0;
					right: 0;
					bottom: 0;
					display: flex;
					align-items: flex-end;
					justify-content: center;
					padding: 2.5rem 1rem 1rem;
					background: linear-gradient(to top, rgba(0, 0, 0, 0.82), transparent);
					color: #fff;
					font-weight: 800;
					font-size: 1.2rem;
					text-align: center;
				}

				img {
					aspect-ratio: 1/1;
					width: 100%;
					height: 100%;
					display: block;
				}
			}
		}

		&.horizontal {
			width: 100%;
			height: 100%;

			.children-container {
				padding: 1.5rem;
			}
		}
	}

	@media (max-width: 820px) {
		.card {
			&:not(.horizontal) {
				width: min(22rem, 100%);
			}

			.children-container .button {
				width: 100%;
			}
		}
	}
</style>
