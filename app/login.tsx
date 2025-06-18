"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useLoginMutation } from "utils/helper/useLoginMutation";

export default function Login() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const initialEmail = searchParams.get("email") || ""; // ✅ Get email from URL if present
	const { mutate, status, isError, error } = useLoginMutation();
	const [email, setEmail] = useState(initialEmail);
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [emailError, setEmailError] = useState<string | null>(null);
	const [passwordError, setPasswordError] = useState<string | null>(null);

	// ✅ Email validation function
	const isValidEmail = (email: string) =>
		/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

	// ✅ Login Mutation
	const handleLogin = (e: React.FormEvent) => {
		e.preventDefault();
		mutate({ email, password });
	};

	return (
		<div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-400 via-indigo-200-200 to-indigo-50">
			<div className="w-full max-w-md p-8 bg-white bg-opacity-90 shadow-md rounded-3xl backdrop-blur-lg">
				<div className="mb-6 text-center">
					<h1 className="text-4xl font-bold text-indigo-600 mb-2">Sign In</h1>
					<p className="text-gray-600">Securely Login to Your Account</p>
				</div>

				{/* Error Message */}
				{/* {isError && (
					<div className="bg-red-500 text-white text-center p-3 rounded-lg mb-4">
						{error?.message}
					</div>
				)} */}

				<form className="space-y-6" onSubmit={handleLogin}>
					{/* Email Input */}
					<div className="space-y-1">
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
								className={`w-full p-3 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4052e4] ${
									emailError ? "border-red-500" : "border-gray-300"
								}`}
								required
							/>
						</div>
						{emailError && <p className="text-red-500 text-sm">{emailError}</p>}
					</div>

					{/* Password Input */}
					<div className="space-y-1">
						<label
							htmlFor="password"
							className="block font-medium text-indigo-600">
							Password
						</label>
						<div className="relative">
							<Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-600 w-5 h-5" />
							<input
								type={showPassword ? "text" : "password"}
								id="password"
								placeholder="Enter your password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className={`w-full p-3 pl-10 pr-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4052e4] ${
									passwordError ? "border-red-500" : "border-gray-300"
								}`}
								required
							/>
							<button
								type="button"
								onClick={() => setShowPassword(!showPassword)}
								className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
								aria-label={showPassword ? "Hide password" : "Show password"}>
								{showPassword ? (
									<EyeOff className="w-5 h-5" />
								) : (
									<Eye className="w-5 h-5" />
								)}
							</button>
						</div>
						{passwordError && (
							<p className="text-red-500 text-sm">{passwordError}</p>
						)}
					</div>

					{/* Forgot Password */}
					<div className="flex justify-end">
						<Link
							href="/forget-password"
							className="text-indigo-600 hover:underline text-sm">
							Forgot Password?
						</Link>
					</div>

					{/* Login Button */}
					<button
						type="submit"
						className={`w-full text-white py-3 rounded-lg cursor cursor-pointer font-medium transition-colors ${
							status === "pending"
								? "bg-gray-400 cursor-not-allowed"
								: "bg-indigo-700 hover:bg-indigo-800"
						}`}
						disabled={status === "pending"}>
						{status === "pending" ? "Logging in..." : "Login"}
					</button>
				</form>
			</div>
		</div>
	);
}
