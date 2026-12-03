import { createServer, preview } from "vite";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";
const stats = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    samples: values.length,
    medianMs: Number(sorted[Math.floor(sorted.length / 2)].toFixed(2)),
    p95Ms: Number(
      sorted[
        Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.95) - 1)
      ].toFixed(2),
    ),
  };
};
async function sample(base, path, count) {
  const times = [];
  for (let i = 0; i < count; i++) {
    const start = performance.now();
    const res = await fetch(base + path, {
      headers: { "Cache-Control": "no-cache" },
    });
    assert.equal(res.status, 200, path);
    await res.arrayBuffer();
    times.push(performance.now() - start);
  }
  return stats(times);
}
const production = await preview({
  preview: { host: "127.0.0.1", port: 4179, strictPort: true },
  logLevel: "silent",
});
const dev = await createServer({
  server: { host: "127.0.0.1", port: 5189, strictPort: true },
  logLevel: "silent",
});
try {
  const start = performance.now();
  await dev.listen();
  const devStartupMs = Number((performance.now() - start).toFixed(2));
  const base =
    "http://127.0.0.1:4179" + production.config.base.replace(/\/$/, "");
  const paths = [
    "/",
    "/about",
    "/services",
    "/contact",
    "/services/fason-imalat",
    "/services/bukum-isleri",
    "/services/kaynakli-imalat",
    "/services/ozel-makine",
  ];
  const refresh = [];
  for (const path of paths)
    refresh.push({ path, ...(await sample(base, path, 15)) });
  const assets = readdirSync("dist/assets").map((name) => {
    const bytes = readFileSync("dist/assets/" + name);
    return { name, bytes: bytes.length, gzip: gzipSync(bytes).length };
  });
  for (const asset of assets) {
    const res = await fetch(base + "/assets/" + asset.name);
    assert.equal(res.status, 200);
    const data = new Uint8Array(await res.arrayBuffer());
    assert.equal(data.length, asset.bytes, asset.name);
    assert.ok(
      !res.headers.get("content-type")?.includes("text/html"),
      "asset must not fall back to index.html",
    );
  }
  const devInitialTransform = await sample(
    "http://127.0.0.1:5189",
    "/src/main.tsx",
    1,
  );
  const devWarmTransform = await sample(
    "http://127.0.0.1:5189",
    "/src/main.tsx",
    15,
  );
  const result = {
    scope:
      "Local HTTP fetch only; not browser navigation, paint, LCP, CLS, INP or real hosting latency. CSS/fonts/images are checked for HTTP integrity, not visual appearance.",
    devStartupMs,
    devInitialTransform,
    devWarmTransform,
    refresh,
    assets,
    assetCount: assets.length,
  };
  writeFileSync("docs/http-performance.json", JSON.stringify(result, null, 2));
  console.log(
    JSON.stringify(
      {
        devStartupMs,
        devInitialTransform,
        devWarmTransform,
        homepage: refresh[0],
        assetsVerified: assets.length,
      },
      null,
      2,
    ),
  );
} finally {
  await dev.close();
  await new Promise((resolve, reject) =>
    production.httpServer.close((error) => (error ? reject(error) : resolve())),
  );
}
