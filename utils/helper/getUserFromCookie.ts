export interface UserCookie {
	id: string;
	companyId: string;
	companyName: string;
	role: string;
	[key: string]: any;
}

export const getUserFromCookie = (): UserCookie | null => {
	try {
		const userCookieRaw = document.cookie.replace(
			/(?:(?:^|.*;\s*)user\s*=\s*([^;]*).*$)|^.*$/,
			"$1"
		);

		if (!userCookieRaw) {
			console.warn("⚠️ No 'user' cookie found.");
			return null;
		}

		const userCookie = JSON.parse(decodeURIComponent(userCookieRaw));

		// Basic validation
		if (!userCookie.id || !userCookie.companyId || !userCookie.companyName) {
			console.warn("⚠️ Incomplete user cookie data:", userCookie);
			return null;
		}

		return {
			id: userCookie.id,
			companyId: userCookie.companyId,
			companyName: userCookie.companyName,
			role: userCookie.role,
			...userCookie,
		};
	} catch (error) {
		console.error("❌ Error parsing user cookie:", error);
		return null;
	}
};

export const getTokenFromCookie = (): string | null => {
	try {
		const match = document.cookie.match(/(?:^|;\s*)token=([^;]*)/);
		return match ? decodeURIComponent(match[1]) : null;
	} catch (error) {
		console.error("❌ Error reading token from cookies:", error);
		return null;
	}
};
