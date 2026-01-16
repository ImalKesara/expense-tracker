import { auth } from '$lib/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/environment';

export async function handle({ event, resolve }) {
	console.log('Handling request...');
	return svelteKitHandler({ auth, event, resolve, building });
}
