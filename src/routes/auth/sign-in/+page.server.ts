import type { Actions } from './$types';
import { auth } from '$lib/auth/server/auth';
import { fail } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { signInSchema } from '$lib/zod/signin_schema';
import z from 'zod';

export const actions = {
	default: async ({ request }) => {
		const formData = Object.fromEntries(await request.formData());

		try {
			const result = signInSchema.parse(formData);

			await auth.api.signInEmail({
				body: {
					email: result.email,
					password: result.password,
					callbackURL: '/'
				}
			});
		} catch (err) {
			console.log(err);
			if (err instanceof z.ZodError) {
				const { fieldErrors: errors } = err.flatten();
				return {
					data: formData,
					errors: {
						error: errors.email
					}
				};
			}

			if (err instanceof APIError) {
				console.log(err);

				return fail(err.statusCode, {
					data: formData,
					errors: {
						error: err.message
					}
				});
			}

			return fail(500, {
				data: formData,
				errors: { email: 'Something went wrong' }
			});
		}
	}
} satisfies Actions;
