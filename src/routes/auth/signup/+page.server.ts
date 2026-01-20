import type { Actions, PageServerLoad } from './$types';
import { fail, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { refinedSignUpForm } from '$lib/zod/sign_up_schema';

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
	}
} satisfies Actions;
