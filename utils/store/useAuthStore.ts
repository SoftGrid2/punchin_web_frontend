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

		if (!id || !companyId || !companyName) {
			return "?id=default&companyId=default&companyName=default";
		}

		return `?id=${id}&companyId=${companyId}&companyName=${encodeURIComponent(
			companyName
		)}&role=${encodeURIComponent(role)}`;
	},
}));
