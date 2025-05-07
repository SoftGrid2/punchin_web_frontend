import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Attendance } from "@/components/main/attendance";
import SingleSkeleton from "@/components/ui/skeleton/SingletonSkeleton";
import ClientLayout from "../client-layout";

export const dynamic = "force-dynamic";

export default async function AttendancePage() {
	const cookieStore = await cookies();
	const token = cookieStore.get("token");

	if (!token) {
		redirect("/not-found");
	}

	return (
		<ClientLayout pathname="/attendance">
			<Suspense fallback={<SingleSkeleton />}>
				<Attendance />
			</Suspense>
		</ClientLayout>
	);
}
