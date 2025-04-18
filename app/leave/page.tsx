// app/leave/page.tsx
import { Suspense} from "react";
import { Leave } from "@/components/main/leave";
import SingleSkeleton from "@/components/ui/skeleton/SingletonSkeleton";
import ClientLayout from "../client-layout";

export const dynamic = "force-dynamic";

export default function LeavePage() {
	return (
		<ClientLayout pathname="/leave">
			<Suspense fallback={<SingleSkeleton />}>
				<Leave />
			</Suspense>
		</ClientLayout>
	);
}
