"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
	const [isOpen, setIsOpen] = useState(false);
	const toggleMenu = () => setIsOpen(!isOpen);

	const navItems = [
		{ text: "Home", href: "/" },
		{ text: "How it Works", href: "/work" },
		{ text: "Contact Us", href: "/contact" },
	];

	return (
		<header className="relative w-full h-12 px-4 md:px-8 py-3 flex justify-between items-center backdrop-blur-md bg-black/30 shadow-md sticky top-0 z-[100]">
			{/* Logo */}
			<div className="h-full flex items-center">
				<Image
					src="/Logo.png"
					alt="Logo"
					width={300} // or adjust as needed
					height={100}
					className="h-32 w-auto object-contain" // increased height
				/>
			</div>

			{/* Desktop Nav */}
			<nav className="hidden md:flex">
				<ul className="flex gap-4 text-sm text-white">
					{navItems.map(({ text, href }) => (
						<li key={text}>
							<Link
								href={href}
								className="px-4 py-2 rounded-full font-semibold transition-all duration-200 hover:bg-white hover:text-black">
								{text}
							</Link>
						</li>
					))}
				</ul>
			</nav>

			{/* Mobile Menu Toggle */}
			<div className="md:hidden z-[60]">
				<button
					onClick={toggleMenu}
					className="text-white focus:outline-none"
					aria-label="Toggle menu">
					{isOpen ? <X size={28} /> : <Menu size={28} />}
				</button>
			</div>

			{/* Mobile Menu */}
			{isOpen && (
				<nav className="fixed top-0 left-0 w-full h-screen bg-black/90 backdrop-blur-lg flex flex-col items-center justify-center md:hidden z-[40] transition-all duration-300">
					{/* Mobile Close Button */}

					{/* Mobile Links */}
					<ul className="flex flex-col items-center gap-6 text-lg z-[60]">
						{navItems.map(({ text, href }) => (
							<li key={text}>
								<Link
									href={href}
									onClick={() => setIsOpen(false)}
									className="block px-6 py-3 rounded-full font-semibold text-white hover:bg-white hover:text-black transition-all duration-200 z-[60]">
									{text}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			)}
		</header>
	);
}
