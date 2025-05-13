"use client";
import { AuroraText } from "@/components/ui/magicui/aurora-text";
import { ShinyButton } from "@/components/ui/magicui/shinybutton";
import { motion } from "framer-motion";
import { DrawCircleText } from "utils/effects/drawCircle";
import { WobbleCardDemo } from "utils/effects/Wobblecard";
import InfiniteTestimonialSlider from "./Testimonals";
import { SafariDemo } from "@/components/ui/utilitycomponents/safariDemo";
import Image from "next/image";
import Link from "next/link";

export default function Body() {
	return (
		<section className="flex flex-col items-center justify-center bg-[#030014] text-white pb-20 px-4 text-center">
			<div className="mb-10 w-full overflow-hidden">
				<motion.h1
					className="inline-block text-4xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl mt-10 leading-tight font-extrabold tracking-tight bg-gradient-to-r from-gray-300 via-gray-100 to-gray-400 text-transparent bg-clip-text drop-shadow-[0_4px_4px_rgba(255,255,255,0.2)]"
					animate={{ x: ["100%", "-100%"] }}
					transition={{ duration: 15, repeat: Infinity, ease: "linear" }}>
					Don’t forget to <AuroraText>Punch</AuroraText> in when you start your
					day!
				</motion.h1>
			</div>

			<motion.div
				initial={{ opacity: 0, y: 40 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.8, ease: "easeOut" }}>
				<div className="w-full">
					<video
						className="w-full max-w-[1000px] mx-auto h-auto rounded-lg shadow-lg object-cover"
						src="/p.mp4"
						autoPlay
						loop
						controls
						muted
						playsInline
					/>
				</div>
			</motion.div>

			<motion.h1
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6 }}
				className="mt-16 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center">
				Why choose us
			</motion.h1>

			<motion.div
				initial={{ scale: 0.95, opacity: 0 }}
				whileInView={{ scale: 1, opacity: 1 }}
				transition={{ duration: 0.7, ease: "easeOut" }}>
				<WobbleCardDemo />
			</motion.div>

			<motion.div
				initial={{ opacity: 0, y: 40 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
				className="  2xl:w-[1250px] w-full h-[500px] border-2 hidden sm:hidden md:block lg:block border-gray-700 mt-24 mb-28 rounded-2xl relative">
				{/* Left Side: Text and SVG */}
				<div className="absolute left-10 top-52 transform -translate-y-1/2">
					<DrawCircleText />

					<div className="absolute hidden  lg:block">
						<svg
							className="absolute top-12 right-12 w-8 h-8 z-10 opacity-80 svg-linear"
							viewBox="0 0 24 24"
							fill="none"
							xmlns="http://www.w3.org/2000/svg">
							<path
								fill="#FFD300"
								stroke="#FFD300"
								strokeWidth="2.5"
								d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.85a.5.5 0 0 0-.85.35Z"
							/>
						</svg>

						<div className="relative bg-purple-700 px-4 py-2 ml-[480px] hidden lg:block rounded-full animate-bounce transition-all text-white rotate-12 hover:bg-purple-800 text-center">
							Get Access Today
						</div>
					</div>

					<p className="text-gray-400 text-xl w-1/2 ml-12 mt-4 text-left">
						Monitor work hours, improve productivity, and ensure accuracy.
					</p>
				</div>

				<div className="mt-96 ml-24 flex justify-start">
					<Link href="/contact" passHref>
						<ShinyButton className="bg-blue-600 hover:bg-blue-700">
							Contact Us
						</ShinyButton>
					</Link>
				</div>
				{/* Right Side: Image */}
				<div className="absolute right-2 top-76 transform -translate-y-1/2">
					<div className="absolute -top-12 right-46 z-10 backdrop-blur-3xl">
						<button className="bg-yellow-500 md:hidden lg:block xl:block text-white px-3 py-1 font-bold rounded-full text-sm font-semibold -rotate-30 shadow-md hover:scale-165 hover:rotate-30 transition">
							Punchin 👊
						</button>
					</div>
					<Image
						width={400}
						height={400}
						src="/1.png"
						alt="Employee Tracking"
						className="hidden md:block lg:block lg:w-[400px] lg:h-[400px] 2xl:w-[600px] rounded-lg shadow-lg"
					/>
				</div>
			</motion.div>

			{/* Uncomment if needed */}
			{/* <InfiniteTestimonialSlider /> */}
		</section>
	);
}
