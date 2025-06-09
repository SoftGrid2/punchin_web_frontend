// store/useEmployeeStore.ts
import { create } from "zustand";
import { getUsersByCompany } from "utils/api";

type User = {
	createdAt: string | number | Date;
	id: string;
	name: string;
	department: string;
};

type EmployeeStore = {
	employees: User[];
	totalEmployees: number;
	fetchEmployees: (companyId: string) => Promise<void>;
};

export const useEmployeeStore = create<EmployeeStore>((set) => ({
	employees: [],
	totalEmployees: 0,
	fetchEmployees: async (companyId) => {
		const users = await getUsersByCompany(companyId);
		set({
			employees: users || [],
			totalEmployees: users?.length || 0,
		});
	},
}));
