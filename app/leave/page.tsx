import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Leave } from "@/components/main/leave";
import SingleSkeleton from "@/components/ui/skeleton/SingletonSkeleton";
import ClientLayout from "../client-layout";

export const dynamic = "force-dynamic";

export default async function LeavePage() {
	const cookieStore = await cookies();
	const token = cookieStore.get("token");

	if (!token) {
		redirect("/not-found");
	}

	return (
		<ClientLayout pathname="/leave">
			<Suspense fallback={<SingleSkeleton />}>
				<Leave />
			</Suspense>
		</ClientLayout>
	);
}
