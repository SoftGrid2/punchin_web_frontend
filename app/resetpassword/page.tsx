import { Suspense } from "react";
import ResetPassword from "app/resetpassword";
export default function ResetPasswordPage() {
	return (
		<Suspense fallback={<div></div>}>
			<ResetPassword />
		</Suspense>
	);
}
