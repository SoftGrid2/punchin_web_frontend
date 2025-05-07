import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { EmployeeDashboard } from "@/components/main/dashboard";
import DashboardSkeleton from "@/components/ui/skeleton/DashboardSkeleton";
import ClientLayout from "../client-layout";

export const dynamic = "force-dynamic";

// Make the component async to use await
export default async function DashboardPage() {
	const cookieStore = await cookies();
	const token = cookieStore.get("token");

	if (!token) {
		redirect("/not-found");
	}

	return (
		<ClientLayout pathname="/dashboard">
			<Suspense fallback={<DashboardSkeleton />}>
				<EmployeeDashboard />
			</Suspense>
		</ClientLayout>
	);
}
