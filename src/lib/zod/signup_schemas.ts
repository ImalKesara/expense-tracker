import type { singlestoreSchema } from 'drizzle-orm/singlestore-core';
import z from 'zod';
const passwordSchema = z
	.string()
	.min(8, 'Password must be at least 8 characters')
	.regex(/[A-Z]/, 'Must include an uppercase letter')
	.regex(/[a-z]/, 'Must include an lower letter')
	.regex(/[0-9]/, 'Must include an number');

export const signUpSchema = z.object({
	username: z
		.string({ error: 'Username is required' })
		.min(3, { error: 'Username must be atleast 3 characters' })
		.trim(),
	email: z.email('Invalid email address').trim(),
	password: passwordSchema
});

export type SignUpInput = z.infer<typeof singlestoreSchema>;
