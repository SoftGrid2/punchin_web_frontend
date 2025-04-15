import { Suspense } from "react";
import { Attendance } from "@/components/main/attendance";
import SingleSkeleton from "@/components/ui/skeleton/SingletonSkeleton";

export default function AttendancePage() {
	return (
		<div>
			<Suspense fallback={<SingleSkeleton />}>
				<Attendance />
			</Suspense>
		</div>
	);
}
