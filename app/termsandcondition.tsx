import Link from "next/link";

export default function TermsAndConditions() {
	return (
		<div className="w-full bg-[#030014] min-h-screen py-10">
			<div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl shadow-lg p-8">
				<Link
					href="/"
					className="text-sm text-blue-500 hover:underline mb-4 inline-block">
					← Back
				</Link>
				<h1 className="text-3xl font-bold text-white mb-4">
					Terms and Conditions
				</h1>
				<p className="mb-4 text-sm text-white">Effective Date: 6-May-2025</p>
				<p className="mb-4 text-white">
					Welcome to <strong>PunchIn</strong>! A GPS attendance tracking
					application, you agree to these terms:
				</p>

				<h2 className="text-xl font-semibold mt-4 mb-2 text-white">
					1. Use of Service
				</h2>
				<p className="mb-4 text-white">
					PunchIn is intended for companies to track employees’ daily attendance
					and location-based check-ins.
				</p>

				<h2 className="text-xl font-semibold mt-4 mb-2 text-white">
					2. User Responsibilities
				</h2>
				<ul className="list-disc ml-6 mb-4 text-white space-y-1">
					<li>Provide accurate employee and company information.</li>
					<li>
						Ensure employees consent to location tracking during work hours.
					</li>
					<li>Use the app only for lawful attendance monitoring.</li>
				</ul>

				<h2 className="text-xl font-semibold mt-4 mb-2 text-white">
					3. Subscription & Payments
				</h2>
				<p className="mb-4 text-white">
					Access to PunchIn may require a subscription. All payments are subject
					to the agreed pricing and billing cycle.
				</p>

				<h2 className="text-xl font-semibold mt-4 mb-2 text-white">
					4. Restrictions
				</h2>
				<p className="mb-4 text-white">
					You may not misuse, reverse-engineer, or attempt to tamper with the
					app.
				</p>

				<h2 className="text-xl font-semibold mt-4 mb-2 text-white">
					5. Liability
				</h2>
				<p className="mb-4 text-white">
					PunchIn is provided “as is.” We are not liable for losses or damages
					resulting from service interruptions, data errors, or misuse.
				</p>

				<h2 className="text-xl font-semibold mt-4 mb-2 text-white">
					6. Changes to Terms
				</h2>
				<p className="mb-4 text-white">
					We may update these terms at any time. Continued use of the app means
					you accept the updated terms.
				</p>
			</div>
		</div>
	);
}
