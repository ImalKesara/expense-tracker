//this is how you are going to interact with the client side

import { adminClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/svelte';
export const authClient = createAuthClient({
	plugins: [adminClient()],
	baseURL: import.meta.env.PUBLIC_BETTER_AUTH_URL
});
