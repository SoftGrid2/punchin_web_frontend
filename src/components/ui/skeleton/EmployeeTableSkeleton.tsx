import { Skeleton } from "@/components/ui/utilitycomponents/skeleton";
import {
	Table,
	TableHeader,
	TableRow,
	TableHead,
	TableBody,
	TableCell,
} from "../../main/table";

const EmployeeTableSkeleton: React.FC = () => {
	return (
		<div className="space-y-4">
			{/* Skeleton for Search and Filter Section */}
			<div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
				<div className="relative sm:w-80">
					<Skeleton className="h-10 w-[800px] rounded-md" />{" "}
					{/* Search Input Skeleton */}
				</div>

				<div className="flex gap-4 w-full sm:w-auto">
					<Skeleton className="h-10 w-[180px] rounded-md" />{" "}
					{/* Select Skeleton */}
					<Skeleton className="h-10 w-10 rounded-md" /> {/* Drawer Skeleton */}
					<Skeleton className="h-10 w-40 rounded-md" />{" "}
					{/* Notification Button Skeleton */}
				</div>
			</div>

			{/* Skeleton for Table */}
			<div className="bg-white rounded-lg shadow-sm overflow-hidden">
				<Table className="w-full">
					<TableHeader>
						<TableRow className="bg-gray-100">
							<TableHead className="text-center w-[120px]">Profile</TableHead>
							<TableHead className="text-center w-[150px]">
								Employee ID
							</TableHead>
							<TableHead className="text-center w-[180px]">
								Employee Name
							</TableHead>
							<TableHead className="text-center w-[220px]">Address</TableHead>
							<TableHead className="text-center w-[160px]">Role</TableHead>
							<TableHead className="text-center w-[140px]">Status</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{Array.from({ length: 5 }).map((_, index) => (
							<TableRow key={index}>
								<TableCell className="text-center">
									<Skeleton className="h-10 w-10 rounded-full ml-10" />{" "}
									{/* Avatar Skeleton */}
								</TableCell>
								<TableCell className="text-center">
									<Skeleton className="h-4 w-20 mx-auto" />{" "}
									{/* Employee ID Skeleton */}
								</TableCell>
								<TableCell className="text-center">
									<Skeleton className="h-4 w-24 mx-auto" />{" "}
									{/* Employee Name Skeleton */}
								</TableCell>
								<TableCell className="text-center">
									<Skeleton className="h-4 w-32 mx-auto" />{" "}
									{/* Address Skeleton */}
								</TableCell>
								<TableCell className="text-center">
									<Skeleton className="h-4 w-20 mx-auto" />{" "}
									{/* Role Skeleton */}
								</TableCell>
								<TableCell className="text-center">
									<Skeleton className="h-6 w-16 mx-auto rounded-md" />{" "}
									{/* Status Badge Skeleton */}
								</TableCell>
							</TableRow>
						))}
					</TableBody>
					<tfoot>
						<tr>
							<td colSpan={7}>
								<div className="w-full flex justify-between items-center gap-6 py-4 px-6">
									<Skeleton className="h-10 w-[100px] rounded-md" />{" "}
									{/* Previous Button Skeleton */}
									<Skeleton className="h-6 w-24" /> {/* Page Info Skeleton */}
									<Skeleton className="h-10 w-[100px] rounded-md" />{" "}
									{/* Next Button Skeleton */}
								</div>
							</td>
						</tr>
					</tfoot>
				</Table>
			</div>
		</div>
	);
};

export default EmployeeTableSkeleton;
