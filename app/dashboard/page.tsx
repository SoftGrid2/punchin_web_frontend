import { Suspense } from "react";
import { EmployeeDashboard } from "@/components/main/dashboard";
import DashboardSkeleton from "@/components/ui/skeleton/DashboardSkeleton";
import ClientLayout from "../client-layout";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
	return (
		<ClientLayout pathname="/dashboard">
			<Suspense fallback={<DashboardSkeleton />}>
				<EmployeeDashboard />
			</Suspense>
		</ClientLayout>
	);
}
