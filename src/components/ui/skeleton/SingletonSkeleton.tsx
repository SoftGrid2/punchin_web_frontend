// components/UnifiedSkeleton.tsx
import StatsGridSkeleton from "./StatsGridSkeleton"; // Adjust path as needed
import EmployeeTableSkeleton from "./EmployeeTableSkeleton"; // Adjust path as needed

const SingleSkeleton: React.FC = () => {
	return (
		<div>
			<StatsGridSkeleton />
			<div className="mt-6">
				<EmployeeTableSkeleton />
			</div>
		</div>
	);
};

export default SingleSkeleton;
