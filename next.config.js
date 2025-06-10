const isProd = process.env.NODE_ENV === "production";

/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: isProd
			? [
					{
						protocol: "https",
						hostname: "punchin.cloud",
						pathname: "/upload/profiles/**", // ✅ correct path
					},
			  ]
			: [
					{
						protocol: "http",
						hostname: "localhost",
						port: "5000",
						pathname: "/Upload/profiles/**",
					},
			  ],
		unoptimized: false,
	},
};

module.exports = nextConfig;
