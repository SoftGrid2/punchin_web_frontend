const isProd = process.env.NODE_ENV === "production";

module.exports = {
	images: {
		remotePatterns: [
			{
				protocol: isProd ? "https" : "http",
				hostname: isProd
					? ["https://punchin.cloud/", "https://www.punchin.cloud"]
					: "localhost",
				port: isProd ? "" : "5000",
				pathname: "/uploads/profiles/**",
			},
		],
	},
};
