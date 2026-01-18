import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from './server/db/index';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { env } from '$env/dynamic/private';

console.log('Google Client ID:', env.GOOGLE_CLIENT_ID);
console.log('Google Secret:', env.GOOGLE_CLIENT_SECRET);

export const auth = betterAuth({
	baseURL: process.env.BETTER_AUTH_URL,
	socialProviders: {
		google: {
			clientId: env.GOOGLE_CLIENT_ID as string,
			clientSecret: env.GOOGLE_CLIENT_SECRET as string
		}
	},
	database: drizzleAdapter(db, {
		provider: 'mysql'
	}),
	plugins: [sveltekitCookies(getRequestEvent)]
});
