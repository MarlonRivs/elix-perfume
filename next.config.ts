import type { NextConfig } from "next";

function supabaseHostname(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!raw) return undefined;
  try {
    return new URL(raw).hostname;
  } catch {
    return undefined;
  }
}

const supabaseHost = supabaseHostname();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      ...(supabaseHost
        ? [
            {
              protocol: "https" as const,
              hostname: supabaseHost,
              pathname: "/storage/v1/object/public/**",
            },
            {
              protocol: "https" as const,
              hostname: supabaseHost,
              pathname: "/storage/v1/object/sign/**",
            },
            {
              protocol: "https" as const,
              hostname: supabaseHost,
              pathname: "/storage/v1/render/image/**",
            },
          ]
        : []),
      {
        protocol: "https" as const,
        hostname: "212global.com",
        pathname: "/**",
      },
      {
        protocol: "https" as const,
        hostname: "cdn.salla.sa",
        pathname: "/**",
      },
      {
        protocol: "https" as const,
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https" as const,
        hostname: "www.myperfumeshop.qa",
        pathname: "/**",
      },
      {
        protocol: "https" as const,
        hostname: "cdn.cloudbf.com",
        pathname: "/**",
      },
      {
        protocol: "https" as const,
        hostname: "img.freepik.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
