import ForgotPassword from "app/ForgotPassword";
import VerifyOtp from "app/VerifyOtp";
import { Suspense } from "react";

export default async function ForgetPassword() {
	return (
		<Suspense fallback={<div></div>}>
			<VerifyOtp />
		</Suspense>
	);
}
