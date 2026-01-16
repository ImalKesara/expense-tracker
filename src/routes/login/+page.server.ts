import type { Actions } from './$types';
export const actions: Actions = {
	login: async ({ request }) => {
		const formData = await request.formData();
		console.log(formData.get('email'));
		console.log(formData.get('password'));
	}
};
