<script lang="ts">
	import '$lib/styles/global.scss';
	import compactLogo from '$lib/assets/logos/50statesCompact.svg';
	import transparentLogo from '$lib/assets/logos/50statesTransparent.svg';

	let { children } = $props();

	const ids = ['about', 'inspirations', 'why', 'contact'];
	const year = new Date().getFullYear();
	let menuOpen = $state(false);
</script>

<svelte:head>
	<title>50 States Travel</title>
	<meta
		name="description"
		content="50 States Travel helps you plan personalized trips across all 50 U.S. states — national parks, theme parks, cruises, and more. Contact us for a free consultation."
	/>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<link rel="icon" href={compactLogo} />
	<script src="https://kit.fontawesome.com/851abbe342.js" crossorigin="anonymous"></script>
</svelte:head>

<header>
	<a href="/" class="logo-link" aria-label="50 States Travel home">
		<img src={transparentLogo} alt="50 States Travel logo" />
	</a>
	<button
		class="menu-button"
		aria-expanded={menuOpen}
		aria-controls="site-nav"
		aria-label={menuOpen ? 'Close menu' : 'Open menu'}
		onclick={() => (menuOpen = !menuOpen)}
	>
		<span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
	</button>
	<nav id="site-nav" class:open={menuOpen} aria-label="Main">
		<ul>
			{#each ids as id (id)}
				<li>
					<a href="/#{id}" onclick={() => (menuOpen = false)}>
						{id.charAt(0).toUpperCase() + id.slice(1)}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</header>

<main>
	{@render children()}
</main>

<footer>
	<img src={transparentLogo} alt="" aria-hidden="true" />
	<nav aria-label="Footer">
		<ul>
			{#each ids as id (id)}
				<li><a href="/#{id}">{id.charAt(0).toUpperCase() + id.slice(1)}</a></li>
			{/each}
		</ul>
	</nav>
	<!-- TODO (John to provide): any social links for the footer. -->
	<p class="footer-contact">
		<a href="tel:+18593985183">859-398-5183</a>
		<a href="mailto:meela.mingua@50statestravel.com">meela.mingua@50statestravel.com</a>
	</p>
	<p>© {year} 50 States Travel. All rights reserved.</p>
</footer>

<style lang="scss">
	header {
		position: fixed;
		top: 0;
		left: 0;
		background: var(--cream);
		padding: 0 2rem;
		width: 100%;
		height: 6rem;
		box-shadow: 0 2px 12px rgba(20, 66, 77, 0.15);

		display: flex;
		justify-content: space-between;
		align-items: center;

		.logo-link {
			display: flex;
			align-items: center;
			min-height: 44px;
		}

		img {
			height: 5rem;
			width: auto;
		}

		.menu-button {
			display: none;
			background: var(--teal);
			color: #fff;
			border: none;
			border-radius: 10px;
			width: 48px;
			height: 48px;
			font-size: 1.4rem;
			line-height: 1;
			cursor: pointer;
		}

		nav {
			display: flex;
			align-items: center;

			ul {
				display: flex;
				padding: 0;
				margin: 0;
				list-style-type: none;
				align-items: center;
				gap: 0.5rem;
			}

			a {
				display: inline-flex;
				align-items: center;
				min-height: 44px;
				padding: 0.5rem 1rem;
				border-radius: 999px;
				color: var(--teal);
				font-weight: 700;

				&:hover {
					background: rgba(20, 66, 77, 0.1);
					text-decoration: none;
				}
			}
		}
	}

	footer {
		background: var(--teal);
		color: var(--text-light);
		text-align: center;
		padding: 2.5rem 1.5rem calc(2.5rem + env(safe-area-inset-bottom));

		img {
			height: 4.5rem;
			width: auto;
			background: var(--cream);
			border-radius: 50%;
			padding: 0.35rem;
		}

		nav ul {
			display: flex;
			flex-wrap: wrap;
			justify-content: center;
			gap: 0.25rem 0.5rem;
			list-style: none;
			padding: 0;
			margin: 1rem 0;
		}

		nav a {
			display: inline-flex;
			align-items: center;
			min-height: 44px;
			padding: 0.5rem 0.9rem;
			font-weight: 700;
		}

		.footer-contact {
			margin: 0 0 0.75rem;

			a {
				display: inline-flex;
				align-items: center;
				min-height: 44px;
				padding: 0.5rem 1rem;
				font-weight: 700;
				color: var(--cream);
				word-break: break-all;
			}
		}

		p {
			margin: 0;
			font-size: 0.9rem;
			opacity: 0.9;
		}
	}

	@media (max-width: 720px) {
		header {
			height: 4.5rem;
			padding: 0 1rem;

			img {
				height: 3.5rem;
			}

			.menu-button {
				display: inline-flex;
				align-items: center;
				justify-content: center;
			}

			nav {
				display: none;
				position: absolute;
				top: 100%;
				left: 0;
				right: 0;
				background: var(--cream);
				box-shadow: 0 12px 20px rgba(20, 66, 77, 0.18);
				padding: 0.5rem 1rem 1rem;

				&.open {
					display: block;
				}

				ul {
					flex-direction: column;
					align-items: stretch;
					gap: 0.25rem;
				}

				a {
					width: 100%;
					min-height: 48px;
					font-size: 1.05rem;
				}
			}
		}
	}
</style>
