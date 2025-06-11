const isProd = process.env.NODE_ENV === "production";

/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "punchin.cloud",
				pathname: "/uploads/profiles/**",
			},
			{
				protocol: "https",
				hostname: "www.punchin.cloud",
				pathname: "/uploads/profiles/**",
			},
			{
				protocol: "http",
				hostname: "localhost",
				port: "5000",
				pathname: "/uploads/profiles/**",
			},
			{
				protocol: "http",
				hostname: "localhost",
				port: "5000",
				pathname: "/Uploads/profiles/**", 
			},
		],
		unoptimized: false,
	},
};

module.exports = nextConfig;
