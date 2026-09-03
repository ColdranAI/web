import type { Config } from "@react-router/dev/config";
import fs from "node:fs";

const slugs = (dir: string) =>
  fs
    .readdirSync(`content/${dir}`)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));

export default {
  ssr: true,
  appDirectory: "src/app",
  future: {
    unstable_viteEnvironmentApi: true,
  },
  async prerender() {
    return [
      "/",
      "/demo",
      "/why-coldran",
      "/privacy",
      "/terms",
      "/about",
      "/team",
      "/pricing",
      "/feature-requests",
      "/enterprise-contact",
      "/play-with-us",
      "/blog",
      "/case-studies",
      "/llms.txt",
      ...slugs("blog").map((s) => `/blog/${s}`),
      ...slugs("case-studies").map((s) => `/case-studies/${s}`),
    ];
  },
} satisfies Config;
