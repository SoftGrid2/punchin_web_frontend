import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useUserStore } from "../store/useAuthStore"; // ✅ Zustand store
import { login } from "../api"; // ✅ API function

interface LoginParams {
	email: string;
	password: string;
}

export function useLoginMutation() {
	const router = useRouter();
	const setUser = useUserStore((state) => state.setUser);
	const getQueryParams = useUserStore((state) => state.getQueryParams);

	return useMutation({
		mutationFn: async ({ email, password }: LoginParams) => {
			const response = await login("POST", "", { email, password });

			if (!response || !response.token) {
				throw new Error("Invalid credentials");
			}

			return response;
		},
		onSuccess: (data) => {
			const { id, companyId, companyName } = data.user;

			localStorage.setItem("token", data.token);
			setUser({ id, companyId, companyName });

			localStorage.setItem(
				"user",
				JSON.stringify({ id, companyId, companyName })
			);

			const queryParams = getQueryParams();

			// 🚀 Always redirect to /company-registration
			router.push(`/company-registration${queryParams}`);
		},
	});
}
