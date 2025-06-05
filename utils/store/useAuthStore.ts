import { create } from "zustand";
import Cookies from "js-cookie";

interface UserState {
	id: string;
	companyId: string;
	companyName: string;
	role: string;
	setUser: (user: {
		id: string;
		companyId: string;
		companyName: string;
		role: string;
	}) => void;
	getQueryParams: () => string;
}

export const useUserStore = create<UserState>((set, get) => ({
	id: "",
	companyId: "",
	companyName: "",
	role: "",

	setUser: (user) => {
		// ✅ Save to cookies instead of localStorage
		Cookies.set("userInfo", JSON.stringify(user), { expires: 7, path: "" }); // Expires in 7 days
		set(user);
	},

	getQueryParams: () => {
		const { id, companyId, companyName, role } = get();

		// Use default values if any required fields are missing
		const _id = id || "default";
		const _companyId = companyId || "default";
		const _companyName = encodeURIComponent(companyName || "default");
		const _role = encodeURIComponent(role || "default");

		// Construct base query key-value pairs
		const queryObj = {
			id: _id,
			companyId: _companyId,
			companyName: _companyName,
			role: _role,
		};

		// Randomize the order of keys
		const keys = Object.keys(queryObj).sort(() => Math.random() - 0.5);
		const queryString = keys
			.map((key) => `${key}=${queryObj[key as keyof typeof queryObj]}`)
			.join("&");

		// Generate a random key and random 200-character value
		const makeid = (length: number) => {
			let result = "";
			const characters =
				"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
			const charactersLength = characters.length;
			for (let i = 0; i < length; i++) {
				result += characters.charAt(
					Math.floor(Math.random() * charactersLength)
				);
			}
			return result;
		};

		const randomKey = makeid(10);
		const randomValue = makeid(200);
		const randomParam = `&${randomKey}=${randomValue}`;

		return `?${randomParam}&${queryString}`;
	},
}));
