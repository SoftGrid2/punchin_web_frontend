import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/main/card";
import { Skeleton } from "@/components/ui/utilitycomponents/skeleton";

const ChartsGridSkeleton = () => {
	return (
		<div className="bg-gray-50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{/* Attendance Pie Chart Skeleton */}
			<Card className="flex-1">
				<CardHeader>
					<CardTitle className="text-lg">
						<Skeleton className="h-5 w-32" />
					</CardTitle>
				</CardHeader>
				<CardContent className="flex justify-center items-center">
					<Skeleton className="h-36 w-36 rounded-full" />
				</CardContent>
				<CardFooter className="flex justify-end -mt-24">
					<div className="text-xs flex flex-col items-end space-y-2">
						{Array.from({ length: 6 }).map((_, index) => (
							<div key={index} className="flex items-center gap-1">
								<Skeleton className="h-3 w-3 rounded-full" />
								<Skeleton className="h-3 w-12" />
							</div>
						))}
					</div>
				</CardFooter>
			</Card>

			{/* Requests Card Skeleton */}
			<Card className="flex-1">
				<CardHeader>
					<CardTitle className="text-lg">
						<Skeleton className="h-5 w-32" />
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					{Array.from({ length: 3 }).map((_, index) => (
						<div key={index} className="flex items-center gap-3">
							<Skeleton className="h-4 w-4 rounded-full" />
							<div className="flex-1">
								<Skeleton className="h-4 w-24" />
								<Skeleton className="h-3 w-32 mt-1" />
							</div>
						</div>
					))}
				</CardContent>
			</Card>

			{/* Leave Applications Skeleton */}
			<Card className="flex-1">
				<CardHeader>
					<CardTitle className="text-lg">
						<Skeleton className="h-5 w-32" />
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-3">
					{Array.from({ length: 3 }).map((_, index) => (
						<div key={index} className="flex items-center justify-between">
							<div className="flex items-center gap-3">
								<Skeleton className="h-10 w-10 rounded-full" />
								<div>
									<Skeleton className="h-4 w-24" />
									<Skeleton className="h-3 w-20 mt-1" />
								</div>
							</div>
							<Skeleton className="h-6 w-16 rounded-md" />
						</div>
					))}
				</CardContent>
			</Card>
		</div>
	);
};

export default ChartsGridSkeleton;
