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

const signup_form = z.object({
	username: z.string().min(2, 'Name must be at least 2 characters').max(255),
	email: z.email('Please enter a valid email address'),
	password: passwordSchema,
	confirmPassword: z.string()
});

export const refinedSignUpForm = signup_form.refine(
	(data) => data.password === data.confirmPassword,
	{
		message: 'Password do not match',
		path: ['confirmPassword']
	}
);
