import { Skeleton } from "@/components/ui/utilitycomponents/skeleton";
import { Card } from "@/components/main/card";

const StatsGridSkeleton: React.FC = () => {
	return (
		<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
			{/* Skeleton for Total Employees */}
			<Card className="bg-gray-50 p-6 rounded-lg shadow-sm animate-pulse">
				<div className="flex items-center justify-between mb-4">
					<div className="h-10 w-10 rounded-md flex items-center justify-center">
						<Skeleton className="h-6 w-6" /> {/* Icon Skeleton */}
					</div>
				</div>
				<h3 className="text-gray-600 text-sm mb-1">
					<Skeleton className="h-4 w-24" /> {/* Title Skeleton */}
				</h3>
				<div className="flex items-center justify-between">
					<Skeleton className="h-8 w-16" /> {/* Value Skeleton */}
					<Skeleton className="h-10 w-10" /> {/* Image/Trend Skeleton */}
				</div>
			</Card>

			{/* Skeleton for Number Of Leaves */}
			<Card className="bg-gray-50 p-6 rounded-lg shadow-sm animate-pulse">
				<div className="flex items-center justify-between mb-4">
					<div className="h-10 w-10 rounded-md flex items-center justify-center">
						<Skeleton className="h-6 w-6" /> {/* Icon Skeleton */}
					</div>
				</div>
				<h3 className="text-gray-600 text-sm mb-1">
					<Skeleton className="h-4 w-24" /> {/* Title Skeleton */}
				</h3>
				<div className="flex items-center justify-between">
					<Skeleton className="h-8 w-16" /> {/* Value Skeleton */}
					<Skeleton className="h-10 w-10" /> {/* Image/Trend Skeleton */}
				</div>
			</Card>

			{/* Skeleton for New Employee */}
			<Card className="bg-gray-50 p-6 rounded-lg shadow-sm animate-pulse">
				<div className="flex items-center justify-between mb-4">
					<div className="h-10 w-10 rounded-md flex items-center justify-center">
						<Skeleton className="h-6 w-6" /> {/* Icon Skeleton */}
					</div>
				</div>
				<h3 className="text-gray-600 text-sm mb-1">
					<Skeleton className="h-4 w-24" /> {/* Title Skeleton */}
				</h3>
				<div className="flex items-center justify-between">
					<Skeleton className="h-8 w-16" /> {/* Value Skeleton */}
					<Skeleton className="h-10 w-10" /> {/* Image/Trend Skeleton */}
				</div>
			</Card>

			{/* Skeleton for DateTime Card */}
			<Card className="bg-gray-50 p-6 rounded-lg shadow-sm animate-pulse flex flex-col items-center justify-center h-44">
				<Skeleton className="h-9 w-32 mb-2" /> {/* Time Skeleton */}
				{/* Uncomment if you want to include date skeleton */}
				{/* <Skeleton className="h-4 w-24" /> Date Skeleton */}
			</Card>
		</div>
	);
};

export default StatsGridSkeleton;
