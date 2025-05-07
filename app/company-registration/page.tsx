import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import CompanyRegistration from "../../app/company-registration";
import CompanyRegistrationSkeleton from "@/components/ui/skeleton/companySkeleton";
import ClientLayout from "../client-layout";

export const dynamic = "force-dynamic";

export default async function CompanyRegistrationPage() {
	const cookieStore = await cookies();
	const token = cookieStore.get("token");

	if (!token) {
		redirect("/not-found");
	}

	return (
		<ClientLayout pathname="/company-registration">
			<Suspense fallback={<CompanyRegistrationSkeleton />}>
				<CompanyRegistration />
			</Suspense>
		</ClientLayout>
	);
}
