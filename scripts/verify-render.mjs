import { createServer, resolveConfig } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter, Routes, Route } from "react-router";
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
const buildBase = (await resolveConfig({}, "build")).base;
const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
const { services } = await vite.ssrLoadModule("/src/data/services.ts");
const ids = services.map((service) => service.id);
if (ids.length !== 4)
  throw new Error("Service coverage changed: review route tests.");
const cases = [
  ["/", "HomePage"],
  ["/about", "AboutPage"],
  ["/services", "ServicesPage"],
  ["/services?category=steel", "ServicesPage"],
  ["/services?q=olmayan", "ServicesPage"],
  ["/services?q=bukum", "ServicesPage"],
  ...ids.map((id) => [`/services/${id}`, "ServiceDetailsPage"]),
  ["/services/unknown", "ServiceDetailsPage"],
  ["/contact?service=" + ids[0], "ContactPage"],
  ["/missing", "NotFoundPage"],
  ["/contact?service=unknown", "ContactPage"],
  ["/services?category=unknown", "ServicesPage"],
];
const results = [];
try {
  for (const [url, name] of cases) {
    const { default: Page } = await vite.ssrLoadModule(
      `/src/pages/${name}.tsx`,
    );
    const { default: Header } = await vite.ssrLoadModule(
      "/src/components/layout/Header.tsx",
    );
    const { default: Footer } = await vite.ssrLoadModule(
      "/src/components/layout/Footer.tsx",
    );
    const html = renderToString(
      createElement(
        MemoryRouter,
        { initialEntries: [url] },
        createElement(Header),
        createElement(
          Routes,
          null,
          createElement(Route, {
            path: name === "ServiceDetailsPage" ? "/services/:id" : "*",
            element: createElement(Page),
          }),
        ),
        createElement(Footer),
      ),
    );
    if ((html.match(/<h1[ >]/g) || []).length !== 1)
      throw new Error("h1 count " + url);
    if (/(?:href|src)="(?:undefined|img\/|[^\"]*\.html)/.test(html))
      throw new Error("Old URL " + url);
    if (url.includes("?q=olmayan") && !html.includes("Hizmet bulunamadı"))
      throw new Error("empty state failed");
    if (url.includes("?q=bukum") && !html.includes("Büküm İşleri"))
      throw new Error("Turkish search failed");
    if (url.includes("/unknown") && !html.includes("Sayfa bulunamadı"))
      throw new Error("unknown service failed");
    if (name === "ContactPage" && !html.includes('disabled=""'))
      throw new Error("Unconfigured WhatsApp send must be disabled");
    if (
      url.includes("service=" + ids[0]) &&
      !html.includes('value="' + ids[0] + '" selected=""')
    )
      throw new Error("Service prefill failed");
    const text = html.replace(/<!--.*?-->/gs, "");
    if (url.includes("?q=bukum") && !text.includes("1 hizmet bulundu"))
      throw new Error("Search count failed");
    if (url.includes("category=steel") && !text.includes("1 hizmet bulundu"))
      throw new Error("Category count failed");
    if (url.includes("category=unknown") && !text.includes("0 hizmet bulundu"))
      throw new Error("Invalid category must show empty state");
    results.push({ url, render: "passed", htmlBytes: Buffer.byteLength(html) });
  }
  if (existsSync("dist/assets"))
    for (const name of readdirSync("dist/assets").filter((f) =>
      f.endsWith(".css"),
    )) {
      for (const match of readFileSync(`dist/assets/${name}`, "utf8").matchAll(
        /url\(["']?([^\)"']+)/g,
      )) {
        const url = match[1].split("?")[0].split("#")[0];
        if (url.startsWith("data:") || url.startsWith("http")) continue;
        if (
          !existsSync(
            url.startsWith("/")
              ? `dist/${url.startsWith(buildBase) ? url.slice(buildBase.length) : url.slice(1)}`
              : `dist/assets/${url}`,
          )
        )
          throw new Error("Missing asset " + url);
      }
    }
  writeFileSync(
    "docs/render-checks.json",
    JSON.stringify(
      { kind: "ReactDOMServer verification; not production SSR", results },
      null,
      2,
    ),
  );
  console.log(
    `${results.length} route render checks and CSS asset references passed.`,
  );
} finally {
  await vite.close();
}
