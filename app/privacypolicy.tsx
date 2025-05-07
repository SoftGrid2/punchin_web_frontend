import Image from "next/image";
import Link from "next/link";
export default function PrivacyPolicy() {
	return (
		<div className="w-full bg-[#030014] min-h-screen py-10">
			<div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl shadow-lg p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
				{" "}
				<div className="text-white text-justify justify-center ">
					<Link
						href="/"
						className="text-sm text-blue-500 hover:underline mb-4 inline-block">
						← Back
					</Link>
					<h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
					<p className="text-sm text-white mb-6">Effective Date: 6-May-2025</p>
					<p className="mb-4">
						At <strong>PunchIn</strong>, we value your privacy and are committed
						to protecting your personal information. This policy explains how we
						collect, use, and safeguard the data you provide when using our GPS
						tracking and attendance application.
					</p>

					<h2 className="text-lg font-semibold mt-4 mb-2">
						Information We Collect
					</h2>
					<ul className="list-disc ml-5 mb-4 space-y-1">
						<li>Employee names, contact details, and attendance data.</li>
						<li>GPS location data for attendance tracking.</li>
						<li>
							Company account information (admin name, company name, email).
						</li>
					</ul>

					<h2 className="text-lg font-semibold mt-4 mb-2">
						How We Use Your Information
					</h2>
					<ul className="list-disc ml-5 mb-4 space-y-1">
						<li>To track employee attendance and work hours.</li>
						<li>To provide companies with attendance reports.</li>
						<li>To improve app performance and user experience.</li>
						<li>To communicate with you about updates or support.</li>
					</ul>

					<h2 className="text-lg font-semibold mt-4 mb-2">Data Security</h2>
					<p className="mb-4">
						We use encryption and secure servers to protect your data and
						restrict access to authorized personnel only.
					</p>

					<h2 className="text-lg font-semibold mt-4 mb-2">
						Third-Party Sharing
					</h2>
					<p className="mb-4">
						We do not sell or share your data with third parties, except when
						required by law or with your explicit consent.
					</p>

					<h2 className="text-lg font-semibold mt-4 mb-2">Your Rights</h2>
					<p className="mb-4">
						You can request access, correction, or deletion of your data by
						contacting us at <strong>zynotexventures@gmail.com</strong>.
					</p>
				</div>
				 <div className="flex justify-center items-center">
					<Image
						src={"/cat.png"}
						alt="Privacy Policy Illustration"
						className="rounded-lg"
						width={800}
						height={800}
					/>
				</div> 
			</div>
		</div>
	);
}
