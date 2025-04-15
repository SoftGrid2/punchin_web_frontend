// components/DashboardSkeleton.tsx
import StatsGridSkeleton from "./StatsGridSkeleton"; // Adjust path as needed
import EmployeeTableSkeleton from "./EmployeeTableSkeleton"; // Adjust path as needed
import ChartsGridSkeleton from "./ChartsGridSkeleton"; // Adjust path as needed

const DashboardSkeleton: React.FC = () => {
	return (
		<div>
			<StatsGridSkeleton />
			<div className="mt-6">
				<ChartsGridSkeleton />
			</div>
			<div className="mt-6">
				<EmployeeTableSkeleton />
			</div>
		</div>
	);
};

export default DashboardSkeleton;
