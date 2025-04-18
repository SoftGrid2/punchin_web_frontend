// app/attendance/page.tsx
import { Suspense } from "react";
import { Attendance } from "@/components/main/attendance";
import SingleSkeleton from "@/components/ui/skeleton/SingletonSkeleton";
import ClientLayout from "../client-layout";

export const dynamic = "force-dynamic"; 

export default function AttendancePage() {
	return (
		<ClientLayout pathname="/attendance">
			<Suspense fallback={<SingleSkeleton />}>
				<Attendance />
			</Suspense>
		</ClientLayout>
	);
}
