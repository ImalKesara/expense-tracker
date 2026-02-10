import { z } from 'zod';

export const signin_form = z.object({
	email: z.email('Please enter a valid email address').trim(),
	password: z.string().min(1, 'Password is required')
});
