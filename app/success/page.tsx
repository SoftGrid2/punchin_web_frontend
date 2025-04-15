// pages/success.tsx (or any appropriate name for your page)
"use client";

import { Suspense } from "react"; // Import Suspense
import dynamic from "next/dynamic";

// Dynamically import SearchParamsComponent with client-side rendering only
const SearchParamsComponent = dynamic(
	() => import("@/components/main/searchParamsComponent"),
	{ ssr: false }
);

const SuccessPage = () => {
	return (
		<div className="flex items-center justify-center h-screen">
			{/* Wrap the component in Suspense to handle loading state */}
			<Suspense fallback={<div>Loading...</div>}>
				<SearchParamsComponent />
			</Suspense>
		</div>
	);
};

export default SuccessPage;
