import { redirect } from '@sveltejs/kit';

export const load = async ({ locals }) => {
	// if user is logged in, redirect to home page even if he/she tried to access login/signup page
	if (locals.user?.id) {
		redirect(302, '/');
	}
};
