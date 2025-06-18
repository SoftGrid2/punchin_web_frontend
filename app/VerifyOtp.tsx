"use client"
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { verifyOtp, resendOtp } from "utils/api";
export default function VerifyOtp() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const email = searchParams.get("email");
	const [otp, setOtp] = useState(["", "", "", ""]); // ← only 4 digits now
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	const handleVerifyOtp = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError(null);

		try {
			await verifyOtp(email!, otp.join(""));

			// Redirect to reset password page on success
			router.push(`/resetpassword?email=${email}`);
		} catch (err) {
			setError("Invalid OTP or something went wrong.");
		} finally {
			setLoading(false);
		}
	};

	const handleChange = (index: number, value: string) => {
		if (/^\d?$/.test(value)) {
			const newOtp = [...otp];
			newOtp[index] = value;
			setOtp(newOtp);

			// Focus next input if not last and value is filled
			if (value && index < otp.length - 1) {
				const nextInput = document.getElementById(`otp-${index + 1}`);
				nextInput?.focus();
			}
		}
	};

	// Handle Resend OTP
	const handleResendOtp = async () => {
		if (!email) {
			setError("Email is required."); // Show inline error
			return;
		}
		try {
			setError(""); // Clear previous error
			setLoading(true);
			await resendOtp(email);
			setSuccessMessage("OTP sent again. Please check your email.");
		} catch (err) {
			setError("Failed to resend OTP. Please try again.");
		} finally {
			setLoading(false);
		}
	};
	

	return (
		<div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-400 via-indigo-200-200 to-indigo-50">
			<div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
				<h2 className="text-xl font-semibold text-center mb-4">
					Please enter the One-Time Password
				</h2>
				<p className="text-center text-gray-600 mb-6">
					A One-Time Password has been sent to {email}
				</p>

				<form onSubmit={handleVerifyOtp} className="space-y-6">
					<div className="flex justify-between">
						{otp.map((digit, index) => (
							<input
								key={index}
								id={`otp-${index}`}
								type="text"
								maxLength={1}
								value={digit}
								onChange={(e) => handleChange(index, e.target.value)}
								className="w-12 h-12 border rounded text-center text-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
							/>
						))}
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
						{loading ? "Validating..." : "Validate"}
					</button>

					<div className="text-center text-sm text-gray-600 space-y-1">
						<button
							type="button"
							className="underline"
							onClick={handleResendOtp}>
							Resend One-Time Password
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
function setSuccessMessage(arg0: string) {
	throw new Error("Function not implemented.");
}

