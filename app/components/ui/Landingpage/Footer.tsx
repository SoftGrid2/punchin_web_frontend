import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";

export default function Footer() {
	return (
		<footer className="bg-[#030014] border-t border-gray-500  text-white py-12 px-6 md:px-16">
			<div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
				{/* Company Section */}
				<div>
					<h2 className="text-xl font-semibold mb-6">Company</h2>
					<ul className="space-y-4">
						<li>
							<Link href="#" className="hover:text-gray-300 transition-colors">
								Contact Us
							</Link>
						</li>
						<li>
							<Link href="#" className="hover:text-gray-300 transition-colors">
								About Us
							</Link>
						</li>
					</ul>

					{/* Social Media Icons */}
					<div className="flex space-x-6 mt-8">
						<Link href="#" aria-label="Facebook">
							<div className="bg-white rounded-full p-2 w-10 h-10 flex items-center justify-center  animate-in transition-all">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 320 512"
									className="w-5 h-5 fill-[#111827]">
									<path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
								</svg>
							</div>
						</Link>
						<Link href="#" aria-label="Instagram">
							<div className="bg-white rounded-full p-2 w-10 h-10 flex items-center justify-center">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 448 512"
									className="w-5 h-5 fill-[#111827]">
									<path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
								</svg>
							</div>
						</Link>
						<Link href="#" aria-label="LinkedIn">
							<div className="bg-white rounded-full p-2 w-10 h-10 flex items-center justify-center">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 448 512"
									className="w-5 h-5 fill-[#111827]">
									<path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
								</svg>
							</div>
						</Link>
					</div>

					{/* Copyright */}
					<p className="text-sm mt-10">
						© Softgrid Infotech pvt Ltd All right reserved.
					</p>
				</div>

				{/* Help Section */}
				<div>
					<h2 className="text-xl font-semibold mb-6">Help</h2>
					<ul className="space-y-4">
						<li>
							<Link href="#" className="hover:text-gray-300 transition-colors">
								Privacy & Policy
							</Link>
						</li>
						<li>
							<Link href="#" className="hover:text-gray-300 transition-colors">
								Terms of Services
							</Link>
						</li>
						<li>
							<Link href="#" className="hover:text-gray-300 transition-colors">
								Refund Policy
							</Link>
						</li>
					</ul>
				</div>

				{/* Subscribe Section */}
				<div>
					<h2 className="text-lg font-semibold mb-6">
						Subscribe to our newsletter
					</h2>
					{/* Email Subscription Form */}
					<div className="flex h-[34px] mt-4 text-[14px] text-white/60">
						<input
							className="input w-[200px] bg-[#09090b] text-[#f4f4f5] px-3 py-1 rounded-l-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-gray-700 focus:ring-offset-2 focus:ring-offset-[#09090b] transition-all duration-150 ease-in-out"
							name="text"
							type="text"
							placeholder="Email"
						/>
						<a
							href="mailto:softgrid2@gmail.com?subject=Newsletter Subscription&body=I would like to subscribe to the newsletter."
							className="text-[#f4f4f5] px-3 bg-indigo-700 py-1 rounded-r-lg border-y border-r border-r-white/10 border-y-white/10 hover:bg-indigo-800 transition-all duration-150 easy-in-out">
							Send
						</a>
					</div>
					{/* Google Play Badge */}
					{/* <Link href="#" className="inline-block">
    <Image
      src="/placeholder.svg?height=80&width=240"
      alt="Get it on Google Play"
      width={240}
      height={80}
      className="rounded-lg"
    />
  </Link> */}
				</div>
			</div>
		</footer>
	);
}
