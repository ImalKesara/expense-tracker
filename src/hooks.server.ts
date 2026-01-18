import { auth } from '$lib/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/environment';
import type { Handle } from '@sveltejs/kit';
import { sequence } from '@sveltejs/kit/hooks';

// first middleware
const authHandle: Handle = ({ event, resolve }) => {
	return svelteKitHandler({ auth, event, resolve, building });
};

export const hanlde = sequence(authHandle);
