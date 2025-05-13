import { useEffect, useState } from "react";
import StatCard from "@/components/main/dashboard";
import { Users, UserPlus } from "lucide-react";
import DateTimeCard from "../../src/components/main/date";
import StatsGridSkeleton from "@/components/ui/skeleton/StatsGridSkeleton";

interface StatsGridProps {
	totalEmployees: number | null;
	totalLeaves: number | null;
	newEmployees: number | null;
	loading: boolean;
}

const StatsGrid: React.FC<StatsGridProps> = ({
	totalEmployees,
	totalLeaves,
	newEmployees,
	loading,
}) => {
	const [isLoading, setIsLoading] = useState(true);

	// Simulate loading (replace with actual data fetching logic)
	useEffect(() => {
		const timer = setTimeout(() => setIsLoading(false), 2000);
		return () => clearTimeout(timer);
	}, []);

	return (
		<div>
			{isLoading || loading ? (
				<StatsGridSkeleton />
			) : (
				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-6">
					{/* Total Employees */}
					<StatCard
						icon={<Users className="h-6 w-6 text-indigo-600" />}
						title="Total Employees"
						value={totalEmployees?.toString() || "0"}
						image="/blue.svg"
						bgColor="bg-indigo-50"
					/>

					{/* Number Of Leaves */}
					<StatCard
						icon={<LeaveIcon className="h-6 w-6 text-red-500" />}
						title="Number Of Leaves"
						value={totalLeaves?.toString() || "0"}
						image="/red.svg"
						bgColor="bg-red-50"
					/>

					{/* New Employee */}
					<StatCard
						icon={<UserPlus className="h-6 w-6 text-green-500" />}
						title="New Employee"
						value={newEmployees?.toString() || "0"}
						image="/green.svg"
						bgColor="bg-green-50"
					/>

					{/* DateTime Card */}
					<div>
						<DateTimeCard />
					</div>
				</div>
			)}
		</div>
	);
};

// Leave Icon Component
function LeaveIcon(props: React.SVGProps<SVGSVGElement>) {
	return (
		<svg
			{...props}
			xmlns="http://www.w3.org/2000/svg"
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round">
			<rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
			<line x1="16" x2="16" y1="2" y2="6" />
			<line x1="8" x2="8" y1="2" y2="6" />
			<line x1="3" x2="21" y1="10" y2="10" />
		</svg>
	);
}

export default StatsGrid;
