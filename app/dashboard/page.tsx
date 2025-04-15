import { Suspense } from "react";
import { EmployeeDashboard } from "@/components/main/dashboard";
import DashboardSkeleton from "@/components/ui/skeleton/DashboardSkeleton";

export default function Dashboard() {
	return (
		<div>
			<Suspense fallback={<DashboardSkeleton />}>
				<EmployeeDashboard />
			</Suspense>
		</div>
	);
}
