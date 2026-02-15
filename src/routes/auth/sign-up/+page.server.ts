import { signUpSchema } from '$lib/zod/signup_schemas';
import z from 'zod';
import type { Actions } from './$types';
import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { eq, or } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import { auth } from '$lib/auth/server/auth';

export const actions = {
	default: async ({ request }) => {
		const formData = Object.fromEntries(await request.formData());
		try {
			// result only pop up when signup schemas keys fullfilled otherwise it does not console other data
			const result = signUpSchema.parse(formData);

			// check email and username exists
			const existsUser = await db
				.select()
				.from(user)
				.where(or(eq(user.name, result.username), eq(user.email, result.email)));
			if (existsUser[0]) {
				if (existsUser[0].email === result.email) {
					return fail(400, {
						data: result,
						errors: {
							email: 'Email already exists. Try logging in.'
						}
					});
				}
				if (existsUser[0].name === result.username) {
					return fail(400, {
						data: result,
						errors: {
							username: 'Username is already taken'
						}
					});
				}
			}

			await auth.api.signUpEmail({
				body: {
					email: result.email,
					name: result.username,
					password: result.password,
					callbackURL: '/auth/sign-in'
				},
				asResponse: true
			});
		} catch (err) {
			if (err instanceof z.ZodError) {
				const { fieldErrors: errors } = err.flatten();
				const { password, ...rest } = formData;

				return {
					data: rest,
					errors: errors
				};
			}
		}
		redirect(303, '/auth/sign-in');
	}
} satisfies Actions;
