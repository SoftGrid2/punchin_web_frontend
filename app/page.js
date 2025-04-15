"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ProductPage from "./ProductPage";

export default function Home() {
	const router = useRouter();

	useEffect(() => {
		const userIsAuthenticated = false;

		if (userIsAuthenticated) {
			router.push("/login");
		}
	}, [router]);

	return <ProductPage />;
}
