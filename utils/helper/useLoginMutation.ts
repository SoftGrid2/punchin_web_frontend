import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useUserStore } from "../store/useAuthStore";
import { login } from "../api";
import Cookies from "js-cookie";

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

			// Handle invalid login or response without token
			if (!response || !response.token) {
				console.error("Login failed:", response); // Log error for debugging
				throw new Error("Invalid credentials");
			}

			return response;
		},
		onSuccess: (data) => {
			const { id, companyId, companyName, hasCompanyProfile, role } = data.user;

			Cookies.set("token", data.token, {
				expires: 7,
				path: "/",
			});

			setUser({ id, companyId, companyName, role });

			Cookies.set(
				"user",
				JSON.stringify({ id, companyId, companyName, role }),
				{
					expires: 7,
					path: "/",
				}
			);

			const queryParams = getQueryParams();

			if (hasCompanyProfile) {
				router.push(`/dashboard${queryParams}`);
			} else {
				router.push(`/company-registration${queryParams}`);
			}
		},
	});
}
