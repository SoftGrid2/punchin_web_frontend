import Link from "next/link";

export default function Footer() {
	return (
		<footer className="bg-[#030014] border-t border-gray-500 text-white py-12 px-4 sm:px-8">
			<div className="w-full mx-auto flex flex-col lg:flex-row lg:justify-between gap-12 items-center text-center sm:text-left">
				{/* Company Section */}
				<div className="flex-1 sm:items-start sm:text-left text-center">
					<h2 className="text-xl font-semibold mb-4">Company</h2>
					<p className="text-md max-w-md mx-auto sm:mx-0">
						Zynotex Ventures is a dynamic technology company driving innovation,
						delivering exceptional digital solutions, and empowering businesses
						to thrive in today’s fast-evolving digital landscape.
					</p>
					<p className="mt-6 break-words">
						<span className="font-semibold">Email: </span>
						<a
							href="mailto:zynotexventures@gmail.com?subject=We are interested in the product&body=Hello Zynotex Ventures team,%0D%0A%0D%0AI am interested in learning more about your product and would like to explore purchasing options.%0D%0A%0D%0APlease provide more details on pricing, features, and how we can proceed.%0D%0A%0D%0AThank you!"
							className="hover:underline">
							zynotexventures@gmail.com
						</a>
					</p>
				</div>

				{/* Help Section */}
				<div className="flex-1 sm:items-start sm:text-left text-center lg:ml-36">
					<h2 className="text-xl font-semibold mb-4">Help</h2>
					<ul className="space-y-3">
						<li>
							<Link href="/contact" className="hover:text-gray-300">
								Contact Us
							</Link>
						</li>
						<li>
							<Link href="/work" className="hover:text-gray-300">
								How it Works
							</Link>
						</li>
						<li>
							<Link href="/privacy" className="hover:text-gray-300">
								Privacy and Policy
							</Link>
						</li>
						<li>
							<Link href="/terms" className="hover:text-gray-300">
								Terms and Conditions
							</Link>
						</li>
						<li>
							<Link href="/refund" className="hover:text-gray-300">
								Refund Policy
							</Link>
						</li>
					</ul>
				</div>

				{/* Subscribe Section */}
				<div className="flex-1 sm:items-start sm:text-left text-center">
					<h2 className="text-lg font-semibold mb-4">
						Subscribe to our newsletter
					</h2>
					<div className="flex  flex-row w-full sm:w-[90%] md:w-[70%] mx-auto sm:mx-0">
						<input
							className="flex-grow bg-[#09090b] text-[#f4f4f5] sm:pl-4 py-2 rounded-tl-md rounded-bl-md  sm:rounded-l-lg sm:rounded-t-none border border-white/10 focus:outline-none  transition"
							type="email"
							placeholder="Your email"
						/>
						<a
							href="mailto:zynotexventures@gmail.com?subject=Newsletter Subscription&body=I would like to subscribe to the newsletter."
							className="px-3 bg-indigo-700 py-2 xl:rounded-br-md lg:rounded-br-md rounded-br-md rounded-tr-md sm:rounded-b-none border-t-0 sm:border-t border border-white/10 hover:bg-indigo-800 transition whitespace-nowrap text-center">
							Send
						</a>
					</div>
					<p className="mt-4 w-64 text-sm">
						Follow us on social media for the latest updates and news.
					</p>
					<div className="flex justify-center sm:justify-start space-x-4 mt-2">
						{/* Facebook */}
						<Link
							href="https://www.facebook.com/profile.php?id=61575959492173"
							aria-label="Facebook">
							<div className="bg-white rounded-full p-2 w-10 h-10 flex items-center justify-center">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 320 512"
									className="w-5 h-5 fill-[#111827]">
									<path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
								</svg>
							</div>
						</Link>
						{/* Instagram */}
						<Link
							href="https://www.instagram.com/zynotex_ventures/"
							aria-label="Instagram">
							<div className="bg-white rounded-full p-2 w-10 h-10 flex items-center justify-center">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 448 512"
									className="w-5 h-5 fill-[#111827]">
									<path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
								</svg>
							</div>
						</Link>
						{/* LinkedIn */}
						<Link
							href="https://www.linkedin.com/in/zynotex-ventures-6022b2364/"
							aria-label="LinkedIn">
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
				</div>
			</div>

			{/* Bottom copyright */}
			<div className="mt-8 text-center">
				<p className="text-sm">© Zynotex Ventures 2025. All rights reserved.</p>
			</div>
		</footer>
	);
}

