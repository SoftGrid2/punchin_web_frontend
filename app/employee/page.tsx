import { Suspense } from "react";
import { Employee } from "@/components/main/employee";
import SingleSkeleton from "@/components/ui/skeleton/SingletonSkeleton";

export default function EmployeePage() {
	return (
		<div>
			<Suspense fallback={<SingleSkeleton />}>
				<Employee />
			</Suspense>
		</div>
	);
}
