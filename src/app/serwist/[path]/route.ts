import { spawnSync } from "node:child_process";
import { createSerwistRoute } from "@serwist/turbopack";

// Changes on every deploy, so returning users get the new version of the app.
const revision =
  process.env.VERCEL_GIT_COMMIT_SHA ||
  spawnSync("git", ["rev-parse", "HEAD"], { encoding: "utf-8" }).stdout?.trim() ||
  crypto.randomUUID();

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } =
  createSerwistRoute({
    // Precache the app shell so it opens with no connection, even on first offline launch.
    additionalPrecacheEntries: [{ url: "/", revision }],
    swSrc: "src/app/sw.ts",
    useNativeEsbuild: true,
  });
