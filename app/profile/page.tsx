import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import Profile from "../profile";
import ProfileSkeleton from "@/components/ui/skeleton/ProfileSkeleton";
import ClientLayout from "../client-layout";

export const metadata = {
	title: "Employee Profile | Punchin",
	description: "View and edit your employee profile details.",
};

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
	const cookieStore = await cookies();
	const token = cookieStore.get("token");

	if (!token) {
		redirect("/not-found");
	}

	return (
		<ClientLayout pathname="/profile">
			<Suspense fallback={<ProfileSkeleton />}>
				<Profile />
			</Suspense>
		</ClientLayout>
	);
}
