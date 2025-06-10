const isProd = process.env.NODE_ENV === "production";

/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "punchin.cloud",
				pathname: "/upload/profiles/**", // unified path for all environments
			},
		],
		unoptimized: false,
	},
};

module.exports = nextConfig;
