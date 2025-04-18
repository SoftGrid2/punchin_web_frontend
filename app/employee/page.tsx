// app/employee/page.tsx
import { Suspense } from "react";
import { Employee } from "@/components/main/employee";
import SingleSkeleton from "@/components/ui/skeleton/SingletonSkeleton";
import ClientLayout from "../client-layout";



export const dynamic = "force-dynamic"; // Ensure dynamic rendering for useSearchParams

export default function EmployeePage() {
	return (
		<ClientLayout pathname="/employee">
			<Suspense fallback={<SingleSkeleton />}>
				<Employee />
			</Suspense>
		</ClientLayout>
	);
}
