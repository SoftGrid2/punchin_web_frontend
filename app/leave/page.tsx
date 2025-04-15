import { Suspense } from "react";
import { Leave } from "@/components/main/leave";
import SingleSkeleton from "@/components/ui/skeleton/SingletonSkeleton";

export default function LeavePage() {
	return (
		<div>
			<Suspense fallback={<SingleSkeleton />}>
				<Leave />
			</Suspense>
		</div>
	);
}
