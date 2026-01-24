import { z } from 'zod';

const passwordSchema = z
	.string()
	.min(8, { message: 'Length must be greater than eight' })
	.max(20, { message: 'Length must be less than twenty' })
	.refine((password) => /[A-Z]/.test(password), {
		message: 'There should be at least one minimum uppercase letter'
	})
	.refine((password) => /[a-z]/.test(password), {
		message: 'Ther should be at least one minimun lowercase letter'
	})
	.refine((password) => /[0-9]/.test(password), { message: 'should be at least one number' })
	.refine((password) => /[!@#$%^&*]/.test(password), {
		message: 'there  should be at least one special character'
	});

export const signin_form = z.object({
	email: z.email('Please enter a valid email address'),
	password: passwordSchema
});
