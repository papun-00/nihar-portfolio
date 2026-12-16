import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
const apiTestFile = path.join(root, "src", "test", "api.test.ts");
const stashDir = path.join(root, ".tmp-pages-stash");
const stashedApi = path.join(stashDir, "api");
const stashedApiTest = path.join(stashDir, "api.test.ts");
const nextCacheDir = path.join(root, ".next");
const outDir = path.join(root, "out");

const staticMetadataRoutes = [
  "src/app/icon.tsx",
  "src/app/opengraph-image.tsx",
  "src/app/robots.ts",
  "src/app/sitemap.ts",
];

fs.rmSync(stashDir, { recursive: true, force: true });
fs.mkdirSync(stashDir, { recursive: true });

let movedApi = false;
let movedApiTest = false;
const originalMetadataFiles = new Map();
let exitCode = 0;

try {
  if (fs.existsSync(apiDir)) {
    fs.renameSync(apiDir, stashedApi);
    movedApi = true;
  }
  if (fs.existsSync(apiTestFile)) {
    fs.renameSync(apiTestFile, stashedApiTest);
    movedApiTest = true;
  }

  // Next 16 output: "export" requires dynamic = "force-static" on metadata routes,
  // which is disallowed when cacheComponents is enabled on standard server builds.
  for (const relPath of staticMetadataRoutes) {
    const absPath = path.join(root, relPath);
    if (fs.existsSync(absPath)) {
      const content = fs.readFileSync(absPath, "utf8");
      originalMetadataFiles.set(absPath, content);
      if (!content.includes('export const dynamic = "force-static"')) {
        fs.writeFileSync(absPath, `${content}\nexport const dynamic = "force-static";\n`, "utf8");
      }
    }
  }

  fs.rmSync(nextCacheDir, { recursive: true, force: true });
  fs.rmSync(outDir, { recursive: true, force: true });

  const result = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: {
      ...process.env,
      GITHUB_PAGES: "true",
      NEXT_PUBLIC_STATIC_EXPORT: "true",
      NEXT_PUBLIC_BASE_PATH: "/nihar-portfolio",
      NEXT_PUBLIC_SITE_URL: "https://papun-00.github.io/nihar-portfolio",
    },
  });

  if (result.status !== 0) {
    exitCode = result.status ?? 1;
  } else {
    // Required for GitHub Pages to serve _next/ static chunks without Jekyll filtering
    fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");
    process.stdout.write(`Static GitHub Pages export generated cleanly at ${outDir}\n`);
  }
} finally {
  for (const [absPath, content] of originalMetadataFiles.entries()) {
    fs.writeFileSync(absPath, content, "utf8");
  }
  if (movedApi && fs.existsSync(stashedApi)) {
    fs.renameSync(stashedApi, apiDir);
  }
  if (movedApiTest && fs.existsSync(stashedApiTest)) {
    fs.renameSync(stashedApiTest, apiTestFile);
  }
  fs.rmSync(stashDir, { recursive: true, force: true });
}

if (exitCode !== 0) {
  process.exit(exitCode);
}
