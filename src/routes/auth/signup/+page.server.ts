import type { Actions, PageServerLoad } from './$types';
import { fail, message, setError, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { refinedSignUpForm } from '$lib/zod/sign_up_schema';
import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { auth } from '$lib/auth';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async () => {
	const form = await superValidate(zod4(refinedSignUpForm));
	return { form };
};

export const actions = {
	signup: async ({ request }) => {
		const form = await superValidate(request, zod4(refinedSignUpForm));
		if (!form.valid) {
			return fail(400, { form });
		}
		const { username, email, password } = form.data;
		const existEmail = await db.select().from(user).where(eq(user.email, email)).limit(1);
		const existUserName = await db.select().from(user).where(eq(user.name, username)).limit(1);
		if (existEmail.length > 0) {
			return setError(form, 'email', 'This email is already registered !!!');
		}
		if (existUserName.length > 0) {
			return setError(form, 'username', 'This username is already taken !!!');
		}
		try {
			await auth.api.signUpEmail({
				body: {
					email,
					name: username,
					password
				}
			});
		} catch (err) {
			console.log(err);
			return message(form, 'Something went wrong', { status: 500 });
		}

		redirect(302, '/auth/login');
	}
} satisfies Actions;
