import Footer from "app/components/ui/Landingpage/Footer";
import Header from "app/components/ui/Landingpage/Header";

export default function Contact() {
	return (
		<div className="bg-[#030014] min-h-screen relative">
			{/* Header */}
			<Header />

			{/* Contact Form Section with iframe as background */}
			<div className="h-auto flex items-center justify-center py-20 px-4 relative">
				{/* Add the iframe behind the contact form */}
				<video
					autoPlay
					muted
					loop
					playsInline
					preload="auto"
					className="absolute top-0 left-0 w-full h-full z-10 blur-xl object-cover">
					<source src="/v1.mp4" type="video/mp4" />
					Your browser does not support the video tag.
				</video>

				<div className="max-w-lg w-full relative z-30">
					<h1 className="text-4xl text-center text-white font-extrabold relative z-20 mb-12">
						Contact Us
					</h1>
					<div className="bg-black/50 backdrop-blur-3xl rounded-lg shadow-xl overflow-hidden">
						<div className="p-8">
							<h2 className="text-center text-3xl font-extrabold text-white">
								Get in Touch
							</h2>
							<p className="mt-4 text-center text-gray-400">
								We’d love to hear from you.
							</p>
							<form
								method="POST"
								action="mailto:softgridinfo2@gmail.com?subject=Contact Us&body=Name: %0A Phone: %0A Email: %0A Message: "
								className="mt-8 space-y-6">
								<div className="space-y-4">
									<div>
										<label htmlFor="name" className="sr-only">
											Name
										</label>
										<input
											id="name"
											name="name"
											type="text"
											autoComplete="name"
											required
											placeholder="Your Name"
											className="appearance-none relative block w-full px-3 py-3 border border-gray-700 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
										/>
									</div>
									<div>
										<label htmlFor="phone" className="sr-only">
											Phone
										</label>
										<input
											id="phone"
											name="phone"
											type="tel"
											autoComplete="tel"
											required
											placeholder="Your Phone"
											className="appearance-none relative block w-full px-3 py-3 border border-gray-700 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
										/>
									</div>
									<div>
										<label htmlFor="email" className="sr-only">
											Email
										</label>
										<input
											id="email"
											name="email"
											type="email"
											autoComplete="email"
											required
											placeholder="Your Email"
											className="appearance-none relative block w-full px-3 py-3 border border-gray-700 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
										/>
									</div>
									<div>
										<label htmlFor="message" className="sr-only">
											Message
										</label>
										<textarea
											id="message"
											name="message"
											rows={4}
											required
											placeholder="Your Message"
											className="appearance-none relative block w-full px-3 py-3 border border-gray-700 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
										/>
									</div>
								</div>

								<div>
									<button
										type="submit"
										className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-gray-100 bg-indigo-500 hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
										Send Message
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>

			{/* Footer */}
			<Footer />
		</div>
	);
}
