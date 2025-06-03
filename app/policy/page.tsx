import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { EmployeeDashboard } from "@/components/main/dashboard";
import ClientLayout from "../client-layout";
import AttendancePolicyForm from "app/Attendance-policy";

export const dynamic = "force-dynamic";

// Make the component async to use await
export default async function Page() {
	const cookieStore = await cookies();
	const token = cookieStore.get("token");

	if (!token) {
		redirect("/not-found");
	}

	return (
		<ClientLayout pathname="/policy">
			<AttendancePolicyForm />
		</ClientLayout>
	);
}
