import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	turbopack: {
		rules: {
			"*.svg": {
				loaders: ["@svgr/webpack"],
				as: "*.js",
			},
		},
	},
	allowedDevOrigins: ["192.168.178.107"],
	reactCompiler: true,
};

export default nextConfig;
