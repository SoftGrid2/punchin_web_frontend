// app/profile/ProfileSkeleton.tsx
"use client";
import { Skeleton } from "@/components/ui/utilitycomponents/skeleton";
import { Card } from "@/components/main/card";
import { Separator } from "@/components/main/seperator";

const ProfileSkeleton: React.FC = () => {
	return (
		<div className="flex-1 bg-background">
			<div className="container mx-auto">
				{/* Header Skeleton */}
				{/* My Profile Skeleton */}
				<Skeleton className="h-6 w-32 mb-4" /> {/* My Profile Title Skeleton */}
				{/* Profile Card Skeleton */}
				<Card className="p-6 mb-6">
					<div className="flex items-center gap-4">
						<div className="relative">
							<Skeleton className="h-20 w-20 rounded-full" />{" "}
							{/* Profile Image Skeleton */}
							<Skeleton className="h-6 w-6 rounded-full absolute bottom-0 right-0" />{" "}
							{/* Camera Button Skeleton */}
						</div>
						<div>
							<Skeleton className="h-6 w-40 mb-2" /> {/* Name Skeleton */}
							<Skeleton className="h-4 w-32" /> {/* Company Name Skeleton */}
						</div>
					</div>
				</Card>
				{/* Basic Information Skeleton */}
				<Card className="mb-6 overflow-hidden">
					<div className="flex justify-between items-center p-6 pb-4">
						<Skeleton className="h-6 w-48" /> {/* Title Skeleton */}
						<Skeleton className="h-10 w-24 rounded-md" />{" "}
						{/* Edit Button Skeleton */}
					</div>
					<Separator />
					<div className="w-full flex flex-wrap justify-between p-6">
						{/* Assuming a single admin for now, matching the Profile component's rendering */}
						<div className="w-full grid grid-cols-3 gap-12">
							<div>
								<Skeleton className="h-4 w-20 mb-2" /> {/* Admin ID Label */}
								<Skeleton className="h-5 w-32" /> {/* Admin ID Value */}
							</div>
							<div>
								<Skeleton className="h-4 w-20 mb-2" /> {/* Name Label */}
								<Skeleton className="h-5 w-32" /> {/* Name Value */}
							</div>
							<div>
								<Skeleton className="h-4 w-20 mb-2" /> {/* Email Label */}
								<Skeleton className="h-5 w-32" /> {/* Email Value */}
							</div>
							<div>
								<Skeleton className="h-4 w-20 mb-2" /> {/* Phone Label */}
								<Skeleton className="h-5 w-32" /> {/* Phone Value */}
							</div>
							<div>
								<Skeleton className="h-4 w-20 mb-2" /> {/* Address Label */}
								<Skeleton className="h-5 w-32" /> {/* Address Value */}
							</div>
						</div>
					</div>
				</Card>
				{/* Company Information Skeleton */}
				<Card className="overflow-hidden">
					<div className="flex justify-between items-center p-6 pb-4">
						<Skeleton className="h-6 w-48" /> {/* Title Skeleton */}
						<Skeleton className="h-10 w-24 rounded-md" />{" "}
						{/* Edit Button Skeleton */}
					</div>
					<Separator />
					<div className="w-full flex flex-wrap justify-between p-6">
						<div className="w-full sm:w-1/3 mb-4">
							<Skeleton className="h-4 w-20 mb-2" /> {/* Company Name Label */}
							<Skeleton className="h-5 w-32" /> {/* Company Name Value */}
						</div>
						<div className="w-full sm:w-1/3 mb-4">
							<Skeleton className="h-4 w-20 mb-2" />{" "}
							{/* Company Address Label */}
							<Skeleton className="h-5 w-32" /> {/* Company Address Value */}
						</div>
						<div className="w-full sm:w-1/3 mb-4">
							<Skeleton className="h-4 w-20 mb-2" /> {/* Company URL Label */}
							<Skeleton className="h-5 w-32" /> {/* Company URL Value */}
						</div>
						<div className="w-full sm:w-1/3 mb-4">
							<Skeleton className="h-4 w-20 mb-2" />{" "}
							{/* Company Branch Label */}
							<Skeleton className="h-5 w-32" /> {/* Company Branch Value */}
						</div>
						<div className="w-full sm:w-1/3 mb-4">
							<Skeleton className="h-4 w-20 mb-2" /> {/* Phone Label */}
							<Skeleton className="h-5 w-32" /> {/* Phone Value */}
						</div>
						<div className="w-full sm:w-1/3 mb-4">
							<Skeleton className="h-4 w-20 mb-2" /> {/* Email Label */}
							<Skeleton className="h-5 w-32" /> {/* Email Value */}
						</div>
					</div>
				</Card>
			</div>
		</div>
	);
};

export default ProfileSkeleton;
