import { create } from "zustand";

type RefreshStore = {
	refreshKey: number;
	triggerRefresh: () => void;
};

export const useGlobalRefreshStore = create<RefreshStore>((set) => ({
	refreshKey: 0,
	triggerRefresh: () =>
		set((state) => ({
			refreshKey: state.refreshKey + 1,
		})),
}));
