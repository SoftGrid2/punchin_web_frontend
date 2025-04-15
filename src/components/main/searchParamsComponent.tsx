// components/main/searchParamsComponent.tsx
"use client";

import { useEffect, useState } from "react";

const SearchParamsComponent = () => {
	const [params, setParams] = useState<{
		companyId: string | null;
		companyName: string | null;
	}>({
		companyId: null,
		companyName: null,
	});

	useEffect(() => {
		const searchParams = new URLSearchParams(window.location.search);
		const companyId = searchParams.get("companyId");
		const companyName = searchParams.get("companyName");

		setParams({ companyId, companyName });
	}, []);

	return (
		<div className="flex items-center justify-center h-screen">
			{params.companyName ? (
				<h1>Company: {params.companyName}</h1>
			) : (
				<p>Loading company details...</p>
			)}
		</div>
	);
};

export default SearchParamsComponent;
