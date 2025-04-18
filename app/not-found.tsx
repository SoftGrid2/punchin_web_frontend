// app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
	return (
		<div className="flex flex-col items-center justify-center min-h-screen bg-background">
			<h1 className="text-4xl font-bold text-indigo-600">
				404 - Page Not Found
			</h1>
			<p className="mt-4 text-gray-500">
				Sorry, the page you're looking for doesn't exist.
			</p>
			<Link href="/dashboard">
				<a className="mt-6 inline-block rounded bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700">
					Go to Dashboard
				</a>
			</Link>
		</div>
	);
}
