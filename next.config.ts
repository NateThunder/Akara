import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	async redirects() {
		return [
			{ source: "/home", destination: "/", permanent: true },
			{ source: "/shop/all", destination: "/shop", permanent: true },
			{ source: "/weddings-events", destination: "/weddings", permanent: true },
			{ source: "/about", destination: "/our-story", permanent: true },
			{ source: "/contact", destination: "/find-us", permanent: true },
		];
	},
};

export default nextConfig;

// Enable calling `getCloudflareContext()` in `next dev`.
// See https://opennext.js.org/cloudflare/bindings#local-access-to-bindings.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
