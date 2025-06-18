import { ReactNode } from "react";

// app/types.ts
export interface Employee {
	dailyAttendance: any;
	employeeId: ReactNode;
	endTime: ReactNode;
	startTime: string;
    workingHours: string;
	email: ReactNode;
	phoneNo: ReactNode;
	profileImage: string;
	id: string;
	name: string;
	address: string;
	role: string;
	status: string;
}
