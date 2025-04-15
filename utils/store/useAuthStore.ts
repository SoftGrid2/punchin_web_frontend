import { create } from "zustand";

interface UserState {
	id: string;
	companyId: string;
	companyName: string;
	setUser: (user: {
		id: string;
		companyId: string;
		companyName: string;
	}) => void;
	getQueryParams: () => string;
}

export const useUserStore = create<UserState>((set, get) => ({
	id: "",
	companyId: "",
	companyName: "",

	setUser: (user) => {
		// ✅ Save to localStorage
		localStorage.setItem("userInfo", JSON.stringify(user));
		set(user);
	},

	getQueryParams: () => {
		const { id, companyId, companyName } = get();
		return `?id=${id}&companyId=${companyId}&companyName=${encodeURIComponent(
			companyName
		)}`;
	},
}));
