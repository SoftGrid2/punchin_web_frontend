// ForgotPassword.tsx
"use client";

import { useState } from "react";
import { forgotPassword } from "../utils/api"; // Make sure this imports your forgotPassword API logic
import { useRouter } from "next/navigation";
import { Mail } from "lucide-react";
import Link from "next/link";

export default function ForgotPassword() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState<string | null>(null);

	const handleForgotPassword = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setMessage("");

		try {
			const response = await forgotPassword("POST", email);
			setMessage(response.message); // Success message from backend
			// Optionally, redirect to verify OTP page
			router.push(`/verify-otp?email=${email}`);
		} catch (error) {
			setMessage("An error occurred, please try again.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-400 via-indigo-200-200 to-indigo-50">
			<div className="w-full max-w-md p-8 bg-white bg-opacity-90 shadow-lg rounded-3xl backdrop-blur-lg">
				<h1 className="text-4xl font-bold text-indigo-600 mb-12 text-center">
					Forgot Password
				</h1>
				<form onSubmit={handleForgotPassword} className="space-y-6 ">
					{/* Email Input */}
					<div className="space-y-">
						<label
							htmlFor="email"
							className="block font-medium text-indigo-600">
							E-mail Address
						</label>
						<div className="relative">
							<Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-600 w-5 h-5" />
							<input
								type="email"
								id="email"
								placeholder="Enter your email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								className="w-full p-3 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4052e4]"
								required
							/>
						</div>
					</div>

					{/* Error or Success Message */}
					{message && (
						<div
							className={`text-center p-3 rounded-lg mb-4 ${
								message.includes("error")
									? "bg-red-500 text-white"
									: "bg-green-500 text-white"
							}`}>
							{message}
						</div>
					)}

					{/* Submit Button */}
					<Link href="verify-otp">
						<button
							type="submit"
							className={`w-full text-white py-3 rounded-lg font-medium transition-colors ${
								loading
									? "bg-gray-400 cursor-not-allowed"
									: "bg-indigo-700 hover:bg-indigo-800"
							}`}
							disabled={loading}>
							{loading ? "Sending..." : "Send OTP"}
						</button>
					</Link>
				</form>
			</div>
		</div>
	);
}
