import Link from "next/link";
import Image from "next/image";
export default function RefundPolicy() {
	return (
		<div className="w-full bg-[#030014] min-h-screen py-10">
			<div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl shadow-lg p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
				<div className="text-white  justify-center">
					<Link
						href="/"
						className="text-sm text-blue-500 hover:underline mb-4 inline-block">
						← Back
					</Link>
					<h1 className="text-3xl font-bold mb-2">Refund Policy</h1>
					<p className="text-sm text-white mb-6">Effective Date: 6-May-2025</p>
					<p className="mb-4">
						At <strong>PunchIn</strong>, we aim to ensure you are satisfied with
						our GPS attendance tracking service.
					</p>

					<h2 className="text-lg font-semibold mt-4 mb-2">
						Subscription Refunds
					</h2>
					<ul className="list-disc ml-5 mb-4 space-y-1">
						<li>
							We offer a 7-day money-back guarantee from the date of purchase.
						</li>
						<li>After 7 days, subscriptions are non-refundable.</li>
					</ul>

					<h2 className="text-lg font-semibold mt-4 mb-2">Cancellation</h2>
					<p className="mb-4">
						You can cancel your subscription anytime from your account settings.
						Access will remain active until the end of the current billing
						cycle.
					</p>

					<h2 className="text-lg font-semibold mt-4 mb-2">
						Requesting a Refund
					</h2>
					<p className="mb-4">
						To request a refund within 7 days, please email{" "}
						<strong>zynotexventures@gmail.com</strong> with your account details
						and reason for cancellation.
					</p>

					<h2 className="text-lg font-semibold mt-4 mb-2">No Refunds</h2>
					<ul className="list-disc ml-5 mb-4 space-y-1">
						<li>Partial subscription periods.</li>
						<li>Failure to use the app or missed attendance reports.</li>
						<li>Technical issues due to unsupported devices.</li>
					</ul>
                    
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
