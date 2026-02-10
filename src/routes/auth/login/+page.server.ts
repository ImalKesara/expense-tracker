import { fail, setError, superValidate } from 'sveltekit-superforms';
import type { Actions, PageServerLoad } from './$types';
import { zod4 } from 'sveltekit-superforms/adapters';
import { signin_form } from '$lib/zod/signIn_schema';
import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { auth } from '$lib/auth';
import { redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';

export const load: PageServerLoad = async () => {
	const form = await superValidate(zod4(signin_form));
	return { form };
};

export const actions = {
	login: async ({ request }) => {
		const form = await superValidate(request, zod4(signin_form));
		if (!form.valid) {
			return fail(400, { form });
		}
		const { email, password } = form.data;
		const emailExist = await db.select().from(user).where(eq(user.email, email)).limit(1);
		if (!emailExist[0]) {
			return setError(form, 'email', 'User does not exist in our system');
		}
		try {
			await auth.api.signInEmail({
				body: {
					email: email,
					password: password
				},
				asResponse: false
			});
		} catch (err) {
			if (err instanceof APIError) {
				return setError(form, 'password', err.message);
			}
			return fail(500, { form, error: 'Internal server error' });
		}
		throw redirect(303, '/');
	}
} satisfies Actions;
