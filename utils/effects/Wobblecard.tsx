"use client";
import Image from "next/image";
import React from "react";
import { WobbleCard } from "../../utils/effects/wobble-card";

export function WobbleCardDemo() {
	return (
		<div className="mt-16">
			<div className="max-w-7xl mx-auto w-full space-y-4">
				{/* First Row */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
					{/* Card 1 */}
					<WobbleCard
						containerClassName="relative overflow-hidden bg-pink-800 lg:col-span-2"
						className="">
						<Image
							src="/noise.webp"
							fill
							alt="Noise texture"
							className="absolute inset-0 object-cover opacity-5 mix-blend-overlay pointer-events-none z-0"
						/>
						<Image
							src="/red.png"
							width={240}
							height={200}
							alt="Effortless Work Hour Tracking"
							className="absolute top-4 left-36 z-10 w-full h-full rounded-xl object-contain hidden lg:block"
						/>
						<div className="max-w-xs relative z-10 p-6">
							<h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
								Effortless Work Hour Tracking
							</h2>
							<p className="mt-4 text-left text-base/6 text-neutral-200">
								Our app streamlines the process of tracking employee work hours,
								ensuring accuracy and efficiency in every step.
							</p>
						</div>
					</WobbleCard>

					{/* Card 2 */}
					<WobbleCard
						containerClassName="relative overflow-hidden bg-blue-800 lg:col-span-1"
						className="">
						<div className="max-w-xs relative z-10 p-6">
							<h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
								Real-Time Notifications
							</h2>
							<p className="mt-4 text-left text-base/6 text-neutral-200">
								Stay updated with instant notifications for any
								attendance-related changes, keeping you informed at all times.
							</p>
						</div>
					</WobbleCard>
				</div>

				{/* Second Row */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
					{/* Card 3 */}
					<WobbleCard
						containerClassName="relative overflow-hidden bg-green-800 lg:col-span-1"
						className="">
						<div className="max-w-xs relative z-10 p-6">
							<h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
								Secure & Reliable
							</h2>
							<p className="mt-4 text-left text-base/6 text-neutral-200">
								With top-notch security measures in place, you can trust our app
								to keep your data safe and confidential.
							</p>
						</div>
					</WobbleCard>

					{/* Card 4 */}
					<WobbleCard
						containerClassName="relative overflow-hidden bg-yellow-800 lg:col-span-2"
						className="">
						<Image
							src="/noise.webp"
							fill
							alt="Noise texture"
							className="absolute inset-0 object-cover opacity-5 mix-blend-overlay pointer-events-none z-0"
						/>
						<Image
							src="/team.png"
							width={240}
							height={200}
							alt="Ideal for Teams"
							className="absolute top-4 left-36 z-10 w-full h-full rounded-xl object-contain hidden lg:block"
						/>
						<div className="max-w-xs relative z-10 p-6">
							<h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
								Ideal for Teams of Any Size
							</h2>
							<p className="mt-4 text-left text-base/6 text-neutral-200">
								Whether you're a small startup or a large corporation, our app
								adapts to your team size and business requirements.
							</p>
						</div>
					</WobbleCard>
				</div>
			</div>
		</div>
	);
}
