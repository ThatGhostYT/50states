<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';
	import type { PageProps } from './$types';

	import type { Image, CardComponentDeclaration } from '$lib/types';

	import Carousel from '$lib/components/Carousel.svelte';
	import Card from '$lib/components/Card.svelte';

	import videoHeader from '$lib/assets/videos/VideoHeader.mp4';
	import logo from '$lib/assets/logos/50states.svg';
	import transparentLogo from '$lib/assets/logos/50statesTransparent.svg';
	import circleLogo from '$lib/assets/logos/50statesCircle.svg';

	import mountRushmore from '$lib/assets/images/MountRushmore.jpeg';
	import alaskaCruise from '$lib/assets/images/AlaskaCruise.jpeg';
	import yellowstone from '$lib/assets/images/Yellowstone.jpeg';
	import route66 from '$lib/assets/images/Route66.jpg';
	import statueOfLiberty from '$lib/assets/images/StatueOfLiberty.jpeg';
	import rooster from '$lib/assets/images/CoolKeyWestRooster.jpeg';

	let { form }: PageProps = $props();

	const carouselImgs: Image[] = [
		{
			src: mountRushmore,
			alt: 'Mount Rushmore'
		},
		{
			src: alaskaCruise,
			alt: 'Alaska'
		},
		{
			src: yellowstone,
			alt: 'Yellowstone'
		}
	];

	const inspirations: CardComponentDeclaration[] = [
		{
			img: {
				src: route66,
				alt: 'Route 66'
			},
			title: 'Route 66 Road Trip'
		},
		{
			img: {
				src: statueOfLiberty,
				alt: 'The Statue of Liberty'
			},
			title: 'Weekend in New York City'
		},
		{
			img: {
				src: rooster,
				alt: 'Key West'
			},
			title: 'Explore the Florida Keys'
		}
	];

	const reasons: CardComponentDeclaration[] = [
		{
			title: 'We are travelers too!',
			children:
				'We have a passion for traveling and the expertise required to book memorable trips.'
		},
		{
			title: 'Deeply Personalized Trips',
			children: 'We listen to what you want out of your trip and plan your dreams.'
		},
		{
			title: 'Trusted Partnerships',
			children: 'We work with reliable airlines, hotels, tour providers, and many more!'
		},
		{
			title: 'Direct Contact',
			children:
				'We work with you closely, before, during, and after your trip to ensure satisfaction.'
		}
	];

	const imgs: Image[] = [
		{
			src: logo
		},
		{
			src: transparentLogo
		},
		{
			src: circleLogo,
			alt: 'My favorite logo'
		}
	];

	let subject = $state('');
	let message = $state('');
	let sending = $state(false);

	// Keep the client's typing if sending fails; clear it only on success.
	const contactEnhance: SubmitFunction = () => {
		sending = true;
		return async ({ result, update }) => {
			await update({ reset: result.type === 'success' });
			if (result.type === 'success') {
				subject = '';
				message = '';
			}
			sending = false;
		};
	};
</script>

<section id="header">
	<video autoplay muted loop playsinline preload="metadata" aria-hidden="true">
		<source src={videoHeader} type="video/mp4" />
	</video>
	<div class="overlay">
		<h1>Your next adventure is waiting.</h1>
		<p>Let us help make your dream trip a reality.</p>
		<a class="cta" href="#contact">Free consultation</a>
	</div>
</section>

<section id="about">
	<div class="content-container">
		<h2>About Us</h2>
		<p>
			50 States Travel began as one family's pursuit to visit every U.S. state and now that we've
			completed our journey, we're ready to start yours. Our expert knowledge and complete
			itineraries will guide you through this very diverse country. From cruising to Alaska,
			road-tripping through national parks, or relaxing on the sandy beaches of Florida, we've done
			it all and you can too.
		</p>
	</div>
	<Carousel imgs={carouselImgs} timer></Carousel>
</section>

<section id="inspirations" class="dark">
	<div class="content-container">
		<h2>Inspirations</h2>
		<p>Having trouble deciding where to go next? Here are some ideas!</p>
		<ul class="card-container">
			{#each inspirations as { img, title, children = "" }}
				<li>
					<Card
						{img}
						{title}
						button={{
							label: 'Personalize',
							subject: `Inquiry about ${title}`,
							message: `I would like to personalize a trip based on the ${title} inspiration. Please provide more information.`,
							redirect: '#contact'
						}}
						bind:subject
						bind:message>{@html children}</Card
					>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section id="why">
	<div class="content-container">
		<h2>Why Choose Us?</h2>
		<p>Choosing the right travel partner makes all the difference!</p>
		<ul class="grid-container">
			{#each reasons as { img, title, children }}
				<li>
					<Card {img} {title} horizontal>{@html children}</Card>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section id="contact" class="dark">
	<div class="content-container">
		<h2>Contact Us!</h2>
		{#if form?.success}
			<div class="form-banner success" role="status">
				<strong
					>Thanks{form.firstName ? `, ${form.firstName}` : ''} — your message is on its way.</strong
				>
				<span
					>Meela will reply within one business day. A confirmation email is headed to your inbox
					too.</span
				>
			</div>
		{:else if form?.message}
			<div class="form-banner error" role="alert">
				<strong>That didn't go through.</strong>
				<span>{form.message}</span>
				<span>
					<a href="mailto:meela.mingua@50statestravel.com">Email meela.mingua@50statestravel.com</a>
					or <a href="tel:+18593985183">call 859-398-5183</a>
				</span>
			</div>
		{/if}
		<p>Ready to start planning your next trip? Contact us for a free consultation!</p>
		<p class="direct-email">
			Prefer to reach us directly?
			<a href="tel:+18593985183">Call 859-398-5183</a>
			<a href="mailto:meela.mingua@50statestravel.com">meela.mingua@50statestravel.com</a>
		</p>
		<form method="POST" use:enhance={contactEnhance}>
			<p class="required-note"><span aria-hidden="true">*</span> Required</p>
			<label>
				<span>Email <span class="req" aria-hidden="true">*</span></span>
				<input
					type="email"
					name="email"
					placeholder="you@example.com"
					autocomplete="email"
					value={form?.values?.email ?? ''}
					required
				/>
			</label>
			<div class="name-row">
				<label>
					<span>First Name <span class="req" aria-hidden="true">*</span></span>
					<input
						type="text"
						name="firstName"
						placeholder="First Name"
						autocomplete="given-name"
						value={form?.values?.firstName ?? ''}
						required
					/>
				</label>
				<label>
					<span>Last Name <span class="req" aria-hidden="true">*</span></span>
					<input
						type="text"
						name="lastName"
						placeholder="Last Name"
						autocomplete="family-name"
						value={form?.values?.lastName ?? ''}
						required
					/>
				</label>
			</div>
			<label>
				<span>Subject</span>
				<input type="text" name="subject" placeholder="Subject" bind:value={subject} />
			</label>
			<label>
				<span>Message <span class="req" aria-hidden="true">*</span></span>
				<textarea name="message" placeholder="My trip idea" bind:value={message} required
				></textarea>
			</label>
			<div class="button-container">
				<button type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send'}</button>
			</div>
		</form>
	</div>
</section>

<style lang="scss">
	section {
		width: 100%;
		position: relative;
		display: flex;
		justify-content: space-around;
		align-items: center;

		.content-container {
			margin: 0 auto;
			width: 100%;
			max-width: 1100px;
		}

		h2 {
			font-size: clamp(1.9rem, 5vw, 2.6rem);
			margin: 0 0 1rem;
		}

		&:not(#header) {
			padding: 5rem 2rem;

			&:nth-child(odd) {
				background: #504128;
				color: var(--text-light);
			}
		}

		&#header {
			min-height: min(88svh, 56rem);
			overflow: hidden;
			background: var(--teal);

			video {
				position: absolute;
				inset: 0;
				width: 100%;
				height: 100%;
				object-fit: cover;
			}

			.overlay {
				position: relative;
				z-index: 1;
				width: 100%;
				padding: 4rem 1.5rem;
				display: flex;
				justify-content: center;
				align-items: center;
				flex-direction: column;
				text-align: center;
				background: linear-gradient(rgba(10, 35, 42, 0.45), rgba(10, 35, 42, 0.72));

				h1 {
					color: #fff;
					font-size: clamp(2.1rem, 7vw, 4rem);
					line-height: 1.12;
					margin: 0 0 0.75rem;
					max-width: 18ch;
					text-shadow: 0 2px 14px rgba(0, 0, 0, 0.45);
				}

				p {
					color: var(--cream);
					font-size: clamp(1.05rem, 3.5vw, 1.4rem);
					margin: 0 0 1.75rem;
				}

				.cta {
					display: inline-flex;
					align-items: center;
					justify-content: center;
					min-height: 56px;
					padding: 0.9rem 2.2rem;
					border-radius: 999px;
					background: var(--orange);
					color: #fff;
					font-weight: 800;
					font-size: 1.1rem;
					box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);

					&:hover {
						text-decoration: none;
						filter: brightness(1.07);
					}
				}
			}
		}

		&#about {
			gap: 2.5rem;

			h2,
			p {
				text-align: left;
			}

			p {
				max-width: 62ch;
				font-size: 1.05rem;
			}
		}

		&#inspirations {
			ul.card-container {
				padding: 0;
				margin: 2rem 0 0;
				list-style-type: none;
				display: flex;
				flex-wrap: wrap;
				justify-content: center;
				gap: 2rem;
			}
		}

		&#why {
			ul.grid-container {
				padding: 0;
				margin: 2rem 0 0;
				list-style-type: none;
				display: grid;
				grid-template-columns: repeat(2, minmax(0, 1fr));
				place-items: stretch;
				gap: 1.5rem;
			}
		}

		&#contact {
			.form-banner {
				display: flex;
				flex-direction: column;
				gap: 0.35rem;
				max-width: 640px;
				margin: 1.5rem auto 0;
				padding: 1rem 1.25rem;
				border-radius: 12px;
				font-size: 1.05rem;
				line-height: 1.5;

				&.success {
					background: var(--cream);
					color: var(--teal, #14424d);
					border: 3px solid var(--orange);
				}

				&.error {
					background: #fff;
					color: #7a1f1f;
					border: 3px solid #c0392b;

					a {
						color: #7a1f1f;
						font-weight: 800;
					}
				}
			}

			.direct-email {
				margin: 1rem 0 0;

				a {
					display: inline-flex;
					align-items: center;
					min-height: 44px;
					padding: 0.4rem 0.8rem;
					font-weight: 800;
					color: var(--cream);
					text-decoration: underline;
					word-break: break-all;
				}
			}

			form {
				display: flex;
				flex-direction: column;
				gap: 1.25rem;
				width: 100%;
				max-width: 640px;
				margin: 2rem auto 0;
				text-align: left;

				.required-note {
					margin: 0;
					font-size: 0.9rem;
				}

				.req {
					color: #ffb37a;
					font-weight: 800;
				}

				.name-row {
					display: grid;
					grid-template-columns: 1fr 1fr;
					gap: 1rem;
				}

				label {
					display: flex;
					flex-direction: column;
					gap: 0.45rem;
					font-weight: bold;

					input,
					textarea {
						width: 100%;
						padding: 0.85rem 1rem;
						border: 2px solid transparent;
						border-radius: 10px;
						font-size: 16px; /* prevents iPhone auto-zoom on focus */
						color: var(--text-dark);
						background: #fff;
					}

					textarea {
						min-height: 150px;
						resize: vertical;
					}
				}

				button {
					width: 100%;
					min-height: 56px;
					padding: 0.9rem 2rem;
					border: none;
					border-radius: 999px;
					background-color: var(--orange);
					color: #fff;
					font-weight: 800;
					font-size: 1.1rem;
					cursor: pointer;

					&:hover {
						filter: brightness(1.07);
					}

					&:disabled {
						opacity: 0.65;
						cursor: wait;
					}
				}
			}
		}
	}

	@media (max-width: 820px) {
		section {
			&:not(#header) {
				padding: 3rem 1.25rem;
			}

			&#header {
				min-height: 72svh;

				.overlay {
					padding: 3rem 1.25rem;

					.cta {
						width: 100%;
						max-width: 22rem;
					}
				}
			}

			&#about {
				flex-direction: column;
				gap: 1.5rem;

				h2,
				p {
					text-align: center;
				}

				p {
					margin-inline: auto;
				}
			}

			&#inspirations ul.card-container {
				flex-direction: column;
				align-items: center;
				gap: 1.5rem;

				li {
					width: 100%;
					display: flex;
					justify-content: center;
				}
			}

			&#why ul.grid-container {
				grid-template-columns: 1fr;
			}

			&#contact form .name-row {
				grid-template-columns: 1fr;
			}
		}
	}
</style>
