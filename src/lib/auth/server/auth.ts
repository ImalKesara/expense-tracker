import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '../../server/db/index';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { env } from '$env/dynamic/private';
import { admin } from 'better-auth/plugins';

export const auth = betterAuth({
	baseURL: env.PUBLIC_BETTER_AUTH_URL,
	secret: env.BETTER_AUTH_SECRET,
	emailAndPassword: {
		enabled: true,
		requireEmailVerification: true
	},
	socialProviders: {
		google: {
			clientId: env.GOOGLE_CLIENT_ID as string,
			clientSecret: env.GOOGLE_CLIENT_SECRET as string
		}
	},
	database: drizzleAdapter(db, {
		provider: 'mysql'
	}),
	//                                 to get cookies
	plugins: [admin(), sveltekitCookies(getRequestEvent)]
});
