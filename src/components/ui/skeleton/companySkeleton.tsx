import { Skeleton } from "@/components/ui/utilitycomponents/skeleton";
import { Card } from "@/components/main/card";

const CompanyRegistrationSkeleton = () => {
	return (
		<div className="container mx-auto">
			{/* Progress Steps Skeleton */}
			<div className="flex justify-end mb-8">
				<div className="flex items-center gap-2">
					<div className="flex items-center">
						<Skeleton className="w-8 h-8 rounded-full" />
						<Skeleton className="w-12 h-0.5 mx-2" />
					</div>
					<Skeleton className="w-8 h-8 rounded-full" />
				</div>
			</div>

			<Card className="max-w-4xl mx-auto p-6 animate-pulse">
				<Skeleton className="h-8 w-56 mb-8" /> {/* Heading */}
				{/* Logo Upload Skeleton */}
				<div className="flex justify-center mb-8">
					<Skeleton className="w-32 h-32 rounded-full" />
				</div>
				{/* Form Fields Skeleton */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{Array.from({ length: 9 }).map((_, index) => (
						<div key={index}>
							<Skeleton className="h-4 w-32 mb-2" /> {/* Label */}
							<Skeleton className="h-10 w-full" /> {/* Input */}
						</div>
					))}

					{/* Company Type Select */}
					<div>
						<Skeleton className="h-4 w-32 mb-2" />
						<Skeleton className="h-10 w-full" />
					</div>

					{/* Branch Field */}
					<div>
						<Skeleton className="h-4 w-32 mb-2" />
						<Skeleton className="h-10 w-full" />
					</div>

					{/* Address Textarea */}
					<div className="col-span-1 md:col-span-2">
						<Skeleton className="h-4 w-32 mb-2" />
						<Skeleton className="h-24 w-full" />
					</div>
				</div>
			</Card>
		</div>
	);
};

export default CompanyRegistrationSkeleton;
