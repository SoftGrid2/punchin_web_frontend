import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Employee } from "@/components/main/employee";
import SingleSkeleton from "@/components/ui/skeleton/SingletonSkeleton";
import ClientLayout from "../client-layout";

export const dynamic = "force-dynamic";

export default async function EmployeePage() {
	const cookieStore = await cookies();
	const token = cookieStore.get("token");

	if (!token) {
		redirect("/not-found");
	}

	return (
		<ClientLayout pathname="/employee">
			<Suspense fallback={<SingleSkeleton />}>
				<Employee />
			</Suspense>
		</ClientLayout>
	);
}
