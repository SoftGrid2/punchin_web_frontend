import dynamic from "next/dynamic";
import { Suspense } from "react";
import SuccessContent from "app/success";

export default function Page() {
	return (
		<Suspense fallback={<div className="text-center mt-20"></div>}>
			<SuccessContent />
		</Suspense>
	);
}
