import { fail, setError, superValidate } from 'sveltekit-superforms';
import type { Actions, PageServerLoad } from './$types';
import { zod4 } from 'sveltekit-superforms/adapters';
import { signin_form } from '$lib/zod/signIn_schema';
import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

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
		console.log(email, password);
		const emailExist = await db.select().from(user).where(eq(user.email, email)).limit(1);
		console.log(emailExist);
		console.log(emailExist[0]);
		if (!emailExist[0]) {
			return setError(form, 'email', 'User does not exist in our system');
		}
	}
} satisfies Actions;
