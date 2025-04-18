import { Suspense } from "react";
import CompanyRegistration from "../../app/company-registration";
import CompanyRegistrationSkeleton from "@/components/ui/skeleton/companySkeleton";
import ClientLayout from "../client-layout";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
	return (
		<ClientLayout pathname="/company-registration">
			<Suspense fallback={<CompanyRegistrationSkeleton />}>
				<CompanyRegistration />
			</Suspense>
		</ClientLayout>
	);
}
