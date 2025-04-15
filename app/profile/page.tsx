// pages/profile.tsx (or any appropriate name for your page)
"use client";

import { Suspense } from "react"; // Import Suspense
import dynamic from "next/dynamic";

// Dynamically import Profile with client-side rendering only
const Profile = dynamic(() => import("../profile"), { ssr: false });
const ProfileSkeleton = dynamic(
	() => import("@/components/ui/skeleton/ProfileSkeleton"),
	{ ssr: false }
);

const ProfilePage = () => {
	return (
		<div className="flex items-center justify-center h-screen">
			<Suspense fallback={<ProfileSkeleton />}>
				<Profile />
			</Suspense>
		</div>
	);
};

export default ProfilePage;
