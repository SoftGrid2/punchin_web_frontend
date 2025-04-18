// app/profile/page.tsx
import { Suspense } from "react";
import Profile from "../profile";
import ProfileSkeleton from "@/components/ui/skeleton/ProfileSkeleton";
import ClientLayout from "../client-layout";

export const metadata = {
	title: "Employee Profile | Punchin",
	description: "View and edit your employee profile details.",
};

export const dynamic = "force-dynamic"; // Required for useSearchParams

export default function ProfilePage() {
	return (
		<ClientLayout pathname="/profile">
			<Suspense fallback={<ProfileSkeleton />}>
				<Profile />
			</Suspense>
		</ClientLayout>
	);
}
