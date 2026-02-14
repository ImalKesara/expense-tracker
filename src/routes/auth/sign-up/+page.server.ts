import { signUpSchema } from '$lib/zod/signup_schemas';
import z from 'zod';
import type { Actions, PageServerLoad } from './$types';

// export const load: PageServerLoad = async () => {
// 	const form = await superValidate(zod4(refinedSignUpForm));
// 	return { form };
// };

export const actions = {
	default: async ({ request }) => {
		const formData = Object.fromEntries(await request.formData());
		try {
			const result = signUpSchema.parse(formData);
			// result only pop up when signup schemas keys fullfilled otherwise it does not console other data
			console.log(result);
		} catch (err) {
			if (err instanceof z.ZodError) {
				const { fieldErrors: errors } = err.flatten();
				const { password, confirmPassword, ...rest } = formData;

				return {
					data: rest,
					errors: errors
				};
			}
		}
	}
} satisfies Actions;
