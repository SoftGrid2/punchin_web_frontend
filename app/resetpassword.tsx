"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { resetPassword } from "utils/api"; // Assuming you have a resetPassword function in your API utils

export default function ResetPassword() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const email = searchParams.get("email"); // Get email from the URL query params
	const [newPassword, setNewPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	const handleResetPassword = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError(null);

		// Check if passwords match
		if (newPassword !== confirmPassword) {
			setError("Passwords do not match.");
			setLoading(false);
			return;
		}

		try {
			// Call the reset password API
			await resetPassword(email!, newPassword, confirmPassword);

			router.push("/login"); // Change this path to wherever your login page is
		} catch (err) {
			setError("Failed to reset password. Please try again.");
			setLoading(false);
		}
	};

	return (
		<div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-400 via-indigo-200-200 to-indigo-50">
			<div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
				<h2 className="text-xl font-semibold text-center mb-4">
					Reset Your Password
				</h2>
				<p className="text-center text-gray-600 mb-6">
					Please enter your new password.
				</p>

				<form onSubmit={handleResetPassword} className="space-y-6">
					<div>
						<label
							htmlFor="newPassword"
							className="block text-sm font-medium text-gray-700">
							New Password
						</label>
						<input
							type="password"
							id="newPassword"
							name="newPassword"
							value={newPassword}
							onChange={(e) => setNewPassword(e.target.value)}
							className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
							required
						/>
					</div>

					<div>
						<label
							htmlFor="confirmPassword"
							className="block text-sm font-medium text-gray-700">
							Confirm Password
						</label>
						<input
							type="password"
							id="confirmPassword"
							name="confirmPassword"
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
							required
						/>
					</div>

					{error && (
						<div className="bg-red-500 text-white text-center p-2 rounded">
							{error}
						</div>
					)}

					<button
						type="submit"
						className={`w-full py-3 rounded text-white font-medium ${
							loading ? "bg-gray-400" : "bg-indigo-600 hover:bg-indigo-700"
						}`}
						disabled={loading}>
						{loading ? "Resetting..." : "Reset Password"}
					</button>
				</form>
			</div>
		</div>
	);
}
