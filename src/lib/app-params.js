import { getAccessToken } from '@base44/sdk';

const isNode = typeof window === 'undefined';

const isClearAccessTokenRequested = () =>
	!isNode && new URLSearchParams(window.location.search).get("clear_access_token") === 'true';

const clearStoredAccessToken = () => {
	window.localStorage.removeItem('base44_access_token');
	window.localStorage.removeItem('token');
}

// Base URL the SDK uses to build the auth redirects (provider login, login
// redirect, logout). When the build ships without VITE_BASE44_APP_BASE_URL the
// SDK produced "undefined/api/auth/login", which landed on the app's 404 page
// on every sign-in attempt. The app is always served from its own origin (the
// published site and the APK WebView), so that origin is the correct fallback.
const resolveAppBaseUrl = () => {
	const fromEnv = import.meta.env.VITE_BASE44_APP_BASE_URL;
	if (fromEnv) return fromEnv;
	if (typeof window !== 'undefined' && window.location.origin) {
		return window.location.origin;
	}
	return undefined;
}

const getAppParams = () => {
	if (isClearAccessTokenRequested()) {
		clearStoredAccessToken();
	}
	return {
		appId: import.meta.env.VITE_BASE44_APP_ID,
		token: getAccessToken(),
		functionsVersion: import.meta.env.VITE_BASE44_FUNCTIONS_VERSION,
		appBaseUrl: resolveAppBaseUrl(),
	}
}


export const appParams = {
	...getAppParams()
}