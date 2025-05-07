import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ReactQueryProvider from "utils/extras/ReactQueryProvider/page";
import SocketProvider from "utils/helper/SocketProvider";
import "react-toastify/dist/ReactToastify.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata = {
	title: "Punchin",
	description: "A simple and easy to use tracking system",
	icons: {
		icon: [
			{
				url: "/pun.ico",
				type: "image/x-icon",
				sizes: "any",
			},
		],
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
			<body>
				{" "}
				{/* ✅ wrap in client component */}
				<ReactQueryProvider>
					<SocketProvider />
					{children}
				</ReactQueryProvider>
			</body>
		</html>
	);
}
