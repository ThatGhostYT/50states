import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import { followUpHTMLContent, sendEmail } from '$lib/packages/email';

export const actions = {
	default: async ({ request, fetch }) => {
		const data = await request.formData();
		const email = data.get('email')?.toString().trim();
		const name = {
			first: data.get('firstName')?.toString().trim(),
			last: data.get('lastName')?.toString().trim()
		};
		const subject = data.get('subject')?.toString().trim() || 'New Contact Form Submission';
		const message = data.get('message')?.toString().trim();

		// Echoed back on failure so the page can keep what the client typed.
		const values = { email, firstName: name.first, lastName: name.last, subject, message };

		if (!email)
			return fail(400, {
				success: false,
				message: 'An email is required.',
				values
			});

		if (!name.first || !name.last)
			return fail(400, {
				success: false,
				message: 'A first and last name are required.',
				values
			});

		if (!message)
			return fail(400, {
				success: false,
				message: 'A message is required.',
				values
			});

		const response = await sendEmail(fetch, {
			subject,
			sender: {
				name: `${name.first} ${name.last} via Contact Form`,
				email: 'contact@50statestravel.com'
			},
			to: [
				{
					name: 'Meela Mingua',
					email: 'meela.mingua@50statestravel.com'
				}
			],
			// Lets Meela reply straight to the client from her inbox.
			replyTo: { name: `${name.first} ${name.last}`, email },
			textContent: `${message}\n\nFrom: ${name.first} ${name.last} ${email}`
		});

		if (!response.success) {
			console.error('Contact form: failed to email Meela', response.error);
			return fail(502, {
				success: false,
				message:
					"Sorry — your message didn't go through. Please try again, or reach Meela directly using the email or phone link below.",
				values
			});
		}

		const followUp = await sendEmail(fetch, {
			subject: 'Thanks for contacting 50 States Travel',
			sender: {
				name: '50 States Travel',
				email: 'contact@50statestravel.com'
			},
			to: [
				{
					name: `${name.first} ${name.last}`,
					email
				}
			],
			replyTo: { name: 'Meela Mingua', email: 'meela.mingua@50statestravel.com' },
			params: {
				firstName: name.first,
				lastName: name.last
			},
			htmlContent: followUpHTMLContent,
			textContent:
				`Hi ${name.first},\n\n` +
				`Thanks for contacting 50 States Travel — your message is on its way to Meela, ` +
				`and she'll reply within one business day.\n\n` +
				`Planning with us is free: we're compensated by our supplier partners, ` +
				`which doesn't increase your price.\n\n` +
				`Need us sooner? Email meela.mingua@50statestravel.com or call 859-398-5183.\n\n` +
				`— 50 States Travel\nhttps://www.50statestravel.com/`
		});

		// Meela already has the inquiry, so a failed auto-reply is not a
		// failed submission — log it for debugging, still confirm to client.
		if (!followUp.success)
			console.error('Contact form: auto-reply to client failed', followUp.error);

		return {
			success: true,
			firstName: name.first
		};
	}
} satisfies Actions;
