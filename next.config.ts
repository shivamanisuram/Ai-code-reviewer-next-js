import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repoName = "Ai-code-reviewer-next-js";

const nextConfig: NextConfig = {
  ...(isGitHubPages
    ? {
        assetPrefix: `/${repoName}/`,
        basePath: `/${repoName}`,
        output: "export" as const,
        trailingSlash: true,
      }
    : {}),
  images: {
    unoptimized: isGitHubPages,
  },
};

export default nextConfig;
