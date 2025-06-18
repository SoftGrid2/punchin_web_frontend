import Cookies from "js-cookie";

export function getCookie(name: string): string | null {
	const value = `; ${document.cookie}`;
	const parts = value.split(`; ${name}=`);
	if (parts.length === 2) return parts.pop()!.split(";").shift() || null;
	return null;
}

export async function login(
	method: string = "POST",
	p0: string,
	body: object | null = null
) {
	try {
		const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
			method,
			headers: {
				"Content-Type": "application/json",
				"x-client-framework": "next",
			},
			credentials: "include",
			body: body ? JSON.stringify(body) : null,
		});

		if (!res.ok) {
			throw new Error(`API Error: ${res.status} ${res.statusText}`);
		}

		return await res.json();
	} catch (error) {
		console.error("API Fetch Error:", error);
		throw new Error("Network error. Please try again.");
	}
}

export async function forgotPassword(method: string = "POST", email: string) {
	try {
		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/auth/forgot-password`,
			{
				method,
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email }), // Send email in the request body
			}
		);

		if (!res.ok) {
			throw new Error(`API Error: ${res.status} ${res.statusText}`);
		}

		return await res.json(); // Returns the response from the backend, e.g., success message
	} catch (error) {
		console.error("API Fetch Error:", error);
		throw new Error("Network error. Please try again.");
	}
}

// Verify OTP
export async function verifyOtp(email: string, otp: string) {
	try {
		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/auth/verify-otp`,
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, otp }),
			}
		);
		if (!res.ok) throw new Error(`API Error: ${res.status} ${res.statusText}`);
		return await res.json();
	} catch (error) {
		console.error("API Fetch Error:", error);
		throw new Error("Network error. Please try again.");
	}
}

// Resend OTP
export async function resendOtp(email: string) {
	try {
		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/auth/resend-otp`,
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email }),
			}
		);
		if (!res.ok) throw new Error(`API Error: ${res.status} ${res.statusText}`);
		return await res.json();
	} catch (error) {
		console.error("API Fetch Error:", error);
		throw new Error("Network error. Please try again.");
	}
}

// Reset Password
export async function resetPassword(
	email: string,
	newPassword: string,
	confirmPassword: string
) {
	try {
		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/auth/reset-password`,
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, newPassword, confirmPassword }),
			}
		);
		if (!res.ok) throw new Error(`API Error: ${res.status} ${res.statusText}`);
		return await res.json();
	} catch (error) {
		console.error("API Fetch Error:", error);
		throw new Error("Network error. Please try again.");
	}
}

// create company profile
export async function companyProfile(
	logoFile: File | null,
	documentFiles: FileList | null,
	companyDetails: any
): Promise<any | null> {
	const formData = new FormData();

	// Append primitive fields explicitly
	formData.append("companyId", companyDetails.companyId);
	formData.append("companyName", companyDetails.companyName);
	formData.append("website", companyDetails.website);
	formData.append("address", companyDetails.address);
	formData.append("city", companyDetails.city);
	formData.append("state", companyDetails.state);
	formData.append("zipCode", companyDetails.zipCode);
	formData.append("phone", companyDetails.phone);
	formData.append("email", companyDetails.email);
	formData.append("industry", companyDetails.industry);
	formData.append(
		"employeesCount",
		String(companyDetails.employeesCount || "")
	);

	// Append optional field (branches or multiple strings)
	if (Array.isArray(companyDetails.branch)) {
		formData.append("branch", companyDetails.branch.join(", "));
	}

	// Append files
	if (logoFile) {
		formData.append("logo", logoFile);
	}

	if (documentFiles) {
		Array.from(documentFiles).forEach((file) => {
			formData.append("documents", file);
		});
	}

	const token = getCookie("token");
	if (!token) {
		console.error("❌ No authentication token found.");
		return null;
	}

	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/profile/${companyDetails.companyId}`,
			{
				method: "POST",
				body: formData,
				headers: {
					Authorization: `Bearer ${token}`,
					// DO NOT SET Content-Type manually for FormData
				},
			}
		);

		if (!response.ok) {
			const errorResponse = await response.json();
			throw new Error(
				`Profile Submission Failed: ${
					errorResponse.error || response.statusText
				}`
			);
		}

		const data = await response.json();
		return data.profile;
	} catch (error) {
		console.error("❌ Error uploading files & submitting profile:", error);
		return null;
	}
}

export async function saveCompanyLocation(companyId: string, locations: any[]) {
	const token = getCookie("token");

	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/profile/${companyId}`, // ✅ Update the main profile
			{
				method: "PUT", // ✅ Use PUT to update profile
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify({ locations }),
			}
		);

		if (!response.ok) {
			const errorResponse = await response.json();
			throw new Error(errorResponse.error || "Failed to save location");
		}

		return await response.json();
	} catch (error) {
		console.error("❌ Error saving location:", error);
		return null;
	}
}

export async function getUsersByCompany(companyId: string) {
	const token = getCookie("token"); // Ensure authentication

	if (!token) {
		console.error("❌ No authentication token found.");
		return null;
	}

	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/user/company/${companyId}`,
			{
				method: "GET",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			}
		);

		if (!response.ok) {
			const errorResponse = await response.json();
			throw new Error(errorResponse.error || "Failed to fetch company users");
		}

		return await response.json();
	} catch (error) {
		console.error("❌ Error fetching company users:", error);
		return null;
	}
}

export async function getDailyAttendanceByCompany(companyId: string) {
	const token = getCookie("token");
	if (!token) {
		console.error("No token");
		return null;
	}

	// Get today's date
	const today = new Date().toISOString().split("T")[0];

	try {
		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/status/daily/${companyId}/${today}`,
			{
				method: "GET",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			}
		);

		if (!res.ok) {
			const err = await res.json();
			throw new Error(err.error || "Failed to fetch attendance");
		}

		return await res.json();
	} catch (err) {
		console.error("❌ Error fetching attendance:", err);
		return null;
	}
}

export async function getTotalLeavesByCompany(companyId: string) {
	const token = getCookie("token");

	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/leave/company/${companyId}`,
			{
				method: "GET",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			}
		);

		if (!response.ok) {
			const errorResponse = await response.json();
			console.error("❌ API Error:", errorResponse);
			throw new Error(errorResponse.error || "Failed to fetch total leaves");
		}

		const data = await response.json();
		return data;
	} catch (error) {
		console.error("❌ Error fetching total leaves:", error);
		return { totalLeaves: 0, leaveRecords: [] };
	}
}

export async function getCompanyData(companyId: string, formattedDate: string) {
	try {
		const token = getCookie("token");

		if (!token) {
			throw new Error("No token found in localStorage!");
		}

		// Fetch users by company ID
		const companyResponse = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/user/company/${companyId}`,
			{
				method: "GET",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			}
		);

		if (!companyResponse.ok) {
			throw new Error(
				`Error fetching company data: ${companyResponse.statusText}`
			);
		}

		const companyData = await companyResponse.json();

		return companyData;
	} catch (error) {
		console.error("❌ API Error fetching company data:", error);
		return null;
	}
}

export async function createUser(formData: FormData, companyId: string) {
	try {
		const token = getCookie("token");

		// 🔹 Log formData entries for debugging
		for (const pair of formData.entries()) {
		}

		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/user/${companyId}`,
			{
				method: "POST",
				headers: {
					Authorization: `Bearer ${token}`, // ✅ Ensure token is sent
				},
				body: formData, // ✅ FormData handles multipart/form-data
			}
		);

		if (!response.ok) {
			const errorData = await response.json();
			throw new Error(`Error creating user: ${errorData.error}`);
		}

		// 🔹 Log response for debugging
		const data = await response.json();

		return data;
	} catch (error) {
		console.error("❌ API Error creating user:", error);
		return null;
	}
}

// Update User function
export async function updateUser(
	companyId: string,
	userData: {
		userId: string;
		name?: string;
		email?: string;
		password?: string;
		phoneNo?: string;
		department?: string;
		address?: string;
		startTime?: string;
		endTime?: string;
		noofLeaves?: number;
		locationIndex?: number;
	},
	profileImage?: File
) {
	try {
		const token = getCookie("token");
		if (!token) {
			throw new Error("No authentication token found");
		}

		const formData = new FormData();
		formData.append("userId", userData.userId);
		if (userData.name) formData.append("name", userData.name);
		if (userData.email) formData.append("email", userData.email);
		if (userData.password) formData.append("password", userData.password);
		if (userData.phoneNo) formData.append("phoneNo", userData.phoneNo);
		if (userData.department) formData.append("department", userData.department);
		if (userData.address) formData.append("address", userData.address);
		if (userData.startTime) formData.append("startTime", userData.startTime);
		if (userData.endTime) formData.append("endTime", userData.endTime);
		if (userData.noofLeaves !== undefined)
			formData.append("noofLeaves", userData.noofLeaves.toString());
		if (userData.locationIndex !== undefined)
			formData.append("locationIndex", userData.locationIndex.toString());
		if (profileImage) formData.append("profileImage", profileImage);

		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/user/${companyId}`,
			{
				method: "PUT",
				headers: {
					Authorization: `Bearer ${token}`,
					"x-client-framework": "next",
				},
				credentials: "include",
				body: formData,
			}
		);

		if (!res.ok) {
			const errorData = await res.json();
			throw new Error(
				`API Error: ${res.status} ${errorData.error || res.statusText}`
			);
		}

		return await res.json();
	} catch (error) {
		console.error("API Fetch Error:", error);
		// if (error instanceof Error) {
		// 	if (error instanceof Error) {
		// 		if (error instanceof Error) {
		// 			if (error instanceof Error) {
		// 				if (error instanceof Error) {
		// 					throw new Error(
		// 						error.message || "Network error. Please try again."
		// 					);
		// 				} else {
		// 					throw new Error("Network error. Please try again.");
		// 				}
		// 			} else {
		// 				throw new Error("Network error. Please try again.");
		// 			}
		// 		} else {
		// 			throw new Error("Network error. Please try again.");
		// 		}
		// 	} else {
		// 		throw new Error("Network error. Please try again.");
		// 	}
		// } else {
		// 	throw new Error("Network error. Please try again.");
		// }
	}
}

// Delete User function
export async function deleteUser(companyId: string, userId: string) {
	try {
		const token = getCookie("token");
		if (!token) {
			throw new Error("No authentication token found");
		}

		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/user/${companyId}`,
			{
				method: "DELETE",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
					"x-client-framework": "next",
				},
				credentials: "include",
				body: JSON.stringify({ userId }),
			}
		);

		if (!res.ok) {
			const errorData = await res.json();
			throw new Error(
				`API Error: ${res.status} ${errorData.error || res.statusText}`
			);
		}

		return await res.json();
	} catch (error) {
		console.error("API Fetch Error:", error);
		//  throw new Error(error.message || "Network error. Please try again.");
	}
}

export const getUserActivityStats = async (companyId: string) => {
	try {
		const token = getCookie("token"); // Get token from localStorage

		if (!token) {
			throw new Error("No token found. Please log in again.");
		}

		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/dashboard/user-stats?companyId=${companyId}`,
			{
				method: "GET",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`, // ✅ Include token in request
				},
			}
		);

		if (!response.ok) {
			throw new Error(`Failed to fetch activity stats: ${response.status}`);
		}

		return await response.json();
	} catch (error) {
		console.error("Error fetching user activity stats:", error);
		return null;
	}
};

export const getCompanyLeaveRequests = async (companyId: string) => {
	try {
		const token = getCookie("token");
		if (!token) {
			throw new Error("No authentication token found!");
		}
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/leave/company/${companyId}`,
			{
				method: "GET",
				credentials: "include", // Ensures authentication cookies are sent
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			}
		);

		if (!response.ok) {
			throw new Error(`HTTP error! Status: ${response.status}`);
		}

		const data = await response.json();
		return data;
	} catch (error) {
		console.error("❌ Error fetching total leaves by company:", error);
		throw error;
	}
};

export const getCompanyRequests = async (companyId: string) => {
	try {
		const token = getCookie("token");
		if (!token) {
			throw new Error("No authentication token found!");
		}

		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/leave/comp/${companyId}`,
			{
				method: "GET",
				credentials: "include", // Ensures authentication cookies are sent
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`, // Send token in header
				},
			}
		);

		if (!response.ok) {
			throw new Error(`HTTP error! Status: ${response.status}`);
		}

		const data = await response.json();
		return data;
	} catch (error) {
		console.error("❌ Error fetching company leave requests:", error);
		throw error;
	}
};

export const createNotification = async (
	companyId: string | null, // ✅ Use companyId instead of userId
	subject: string,
	body: string
) => {
	if (!companyId) {
		console.error("❌ Error: Missing companyId for notification request!");
		return;
	}

	const token = getCookie("token");
	if (!token) {
		throw new Error("No authentication token found!");
	}

	const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/notifications/company/${companyId}`;

	const response = await fetch(apiUrl, {
		method: "POST",
		credentials: "include",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		body: JSON.stringify({ subject, body }),
	});

	if (!response.ok) {
		throw new Error(`HTTP error! Status: ${response.status}`);
	}

	return await response.json();
};

export async function getCompanyProfile(companyId: string) {
	const token = getCookie("token");
	if (!token) {
		console.error("❌ No authentication token found!");
		return null;
	}

	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/profile/${companyId}`,
			{
				method: "GET",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			}
		);

		if (!response.ok) {
			const errorResponse = await response.json();
			console.error("❌ API Error:", errorResponse);
			return null;
		}

		return await response.json();
	} catch (error) {
		console.error("❌ Network Error:", error);
		return null;
	}
}

export interface AdminUpdate {
	id: string;
	name?: string;
	email?: string;
	phoneNo?: string;
	address?: string;
	profileImage?: string;
}

export interface UpdateCompanyProfileData {
	companyName?: string;
	logo?: string;
	website?: string;
	phone?: string;
	email?: string;
	branch?: string;
	address?: string;
	admins?: AdminUpdate[];
}

export const updateCompanyProfile = async (
	companyId: string,

	data: FormData,
	token: string
): Promise<any> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/profile/Company/${companyId}`,
			{
				method: "PUT",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			}
		);

		if (!response.ok) {
			const errorData = await response.json();
			throw new Error(errorData.error || "Failed to update company profile");
		}

		return await response.json();
	} catch (error: any) {
		console.error("❌ Error updating company profile:", error.message);
		throw { error: error.message || "Internal Server Error" };
	}
};

export interface UpdateCompanyProfileData {
	companyName?: string;
	website?: string;
	phone?: string;
	email?: string;
	branch?: string;
	address?: string;
	city?: string;
	state?: string;
	zipCode?: string;
	industry?: string;
	locations?: {
		coordinates: [number, number];
		address?: string;
	}[];
}

export const updatedCompanyProfile = async (
	companyId: string,
	data: UpdateCompanyProfileData
): Promise<any> => {
	try {
		const token = Cookies.get("token");
		if (!token) throw new Error("Authentication token missing");

		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/profile/${companyId}`,
			{
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify(data),
			}
		);

		if (!response.ok) {
			const errorData = await response.json();
			throw new Error(errorData.error || "Failed to update company profile");
		}

		return await response.json();
	} catch (error: any) {
		console.error("❌ Error updating company profile:", error.message);
		throw { error: error.message || "Internal Server Error" };
	}
};

export async function logout() {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`,
			{
				method: "GET",
				credentials: "include",
			}
		);

		if (!response.ok) {
			throw new Error(
				`Logout failed: ${response.status} ${response.statusText}`
			);
		}

		localStorage.removeItem("token");

		return await response.json();
	} catch (error) {
		console.error("❌ Error during logout:", error);
		throw new Error("Logout failed. Please try again.");
	}
}

export async function getEmployeeById(id: string) {
	try {
		const token = getCookie("token");
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/user/details/${id}`,
			{
				method: "GET",
				credentials: "include",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			}
		);

		if (!response.ok) {
			throw new Error(
				`Failed to fetch employee: ${response.status} ${response.statusText}`
			);
		}

		const data = await response.json();

		// Return both user and attendance
		return {
			employee: data.user,
			attendance: data.attendance,
			location: data.location,
		};
	} catch (error) {
		console.error("❌ Error fetching employee details:", error);
		throw new Error("Could not fetch employee details. Please try again.");
	}
}

export const getCompanyLocations = async (companyId: string) => {
	try {
		const token = getCookie("token");

		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/profile/${companyId}/locations`,
			{
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
				},
			}
		);

		if (!res.ok) throw new Error("Failed to fetch locations");

		const data = await res.json();
		return data.data; // assuming your backend returns { data: [...] }
	} catch (error) {
		console.error("Error fetching locations:", error);
		throw error;
	}
};

export const approveLeaveRequest = async (leaveId: string) => {
	try {
		const token = getCookie("token");

		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/leave/approve/${leaveId}`,
			{
				method: "PUT",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
				},
			}
		);

		if (!res.ok) throw new Error("Failed to approve leave");

		const data = await res.json();
		return data;
	} catch (error) {
		console.error("Error approving leave:", error);
		throw error;
	}
};

export const rejectLeaveRequest = async (leaveId: string) => {
	try {
		const token = getCookie("token");

		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/leave/cancel/${leaveId}`,
			{
				method: "PUT",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
				},
			}
		);

		if (!res.ok) throw new Error("Failed to reject leave");

		const data = await res.json();
		return data;
	} catch (error) {
		console.error("Error rejecting leave:", error);
		throw error;
	}
};

export const getUserLeaves = async (userId: string) => {
	try {
		const token = getCookie("token");

		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/leave/${userId}`,
			{
				method: "GET",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
				},
			}
		);

		if (!res.ok) throw new Error("Failed to fetch user leaves");

		const data = await res.json();
		return data; // This will be the array of leave objects
	} catch (error) {
		console.error("Error fetching user leaves:", error);
		throw error;
	}
};

export const createSupportTicket = async (
	subject: string,
	description: string,
	userId: string,
	companyId: string
) => {
	try {
		const token = getCookie("token");

		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/support-tickets/${userId}/${companyId}`,
			{
				method: "POST",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					subject,
					description,
					userId,
					companyId,
				}),
			}
		);

		if (!res.ok) throw new Error("Failed to create support ticket");

		const data = await res.json();
		return data.ticket; // This will include the message and created ticket
	} catch (error) {
		console.error("Error creating support ticket:", error);
		throw error;
	}
};

export const trackUserLocation = async (
	userId: string,
	latitude: number,
	longitude: number
) => {
	try {
		const token = getCookie("token");

		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/location/track`,
			{
				method: "POST",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ userId, latitude, longitude }),
			}
		);

		if (!res.ok) throw new Error("Failed to track user location");

		const data = await res.json();
		return data; // { message: "Location tracked successfully" }
	} catch (error) {
		console.error("Error tracking location:", error);
		throw error;
	}
};

export async function getUserLocationHistory(userId: string) {
	try {
		const token = getCookie("token");

		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/location/history`,
			{
				method: "POST", // <-- use POST
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
				credentials: "include",
				body: JSON.stringify({ userId }), // <-- send userId in body
			}
		);

		if (!response.ok) {
			throw new Error(
				`Failed to fetch location history: ${response.status} ${response.statusText}`
			);
		}

		const data = await response.json();
		console.log("Location history data:", data);
		return data;
	} catch (error) {
		console.error("❌ Error fetching location history:", error);
		throw new Error("Could not fetch location history. Please try again.");
	}
}

// Create Attendance Policy
export const createAttendancePolicy = async (policyData: {
	fullDayHours: number;
	halfDayHours: number;
	lateThreshold: number;
	earlyLeaveThreshold: number;
}) => {
	try {
		const token = getCookie("token");

		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/policy/create`,
			{
				method: "POST",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify(policyData),
			}
		);

		if (!res.ok) {
			const errorData = await res.json();
			throw new Error(errorData.error || "Failed to create policy");
		}

		return await res.json(); // { message, data }
	} catch (error) {
		console.error("Error creating attendance policy:", error);
		throw error;
	}
};

// Update Attendance Policy
export const updateAttendancePolicy = async (policyData: {
	fullDayHours: number;
	halfDayHours: number;
	lateThreshold: number;
	earlyLeaveThreshold: number;
}) => {
	try {
		const token = getCookie("token");

		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/policy/update`,
			{
				method: "PUT",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify(policyData),
			}
		);

		if (!res.ok) {
			const errorData = await res.json();
			throw new Error(errorData.error || "Failed to update policy");
		}

		return await res.json(); // { message, data }
	} catch (error) {
		console.error("Error updating attendance policy:", error);
		throw error;
	}
};

export const fetchAttendancePolicy = async () => {
	try {
		const token = getCookie("token");
		const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/policy`, {
			method: "GET",
			headers: {
				Authorization: `Bearer ${token}`,
				"Content-Type": "application/json",
			},
		});

		if (!res.ok) {
			if (res.status === 404) {
				// No policy found, return null to signal no data
				return null;
			}
			const errorData = await res.json();
			throw new Error(errorData.error || "Failed to fetch policy");
		}

		const data = await res.json();
		return data.data; // The policy object
	} catch (error) {
		console.error("Error fetching attendance policy:", error);
		throw error;
	}
};
