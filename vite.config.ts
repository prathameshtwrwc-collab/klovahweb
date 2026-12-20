import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

import { ROUTE_SEO, type RouteSeo } from "./src/data/seo";
import { SITE } from "./src/data/site";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// One HTML file per route (own title, description, canonical), plus 404, sitemap and robots.
function seoPages(): Plugin {
  return {
    name: "seo-pages",
    apply: "build",
    closeBundle() {
      const dist = path.resolve(__dirname, "dist");
      const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
      const attr = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      // Only the <head> is rewritten; the inlined script must stay untouched.
      const headEnd = template.indexOf("</head>");
      const render = ({ path: route, title, description }: RouteSeo) => {
        let head = template.slice(0, headEnd);
        const set = (pattern: RegExp, value: string) => {
          if (!pattern.test(head)) throw new Error(`seo-pages: ${pattern} not found in index.html`);
          head = head.replace(pattern, (_m, before, after) => before + attr(value) + after);
        };
        set(/(<title>)[^<]*(<\/title>)/, title);
        set(/(name="description" content=")[^"]*(")/, description);
        set(/(property="og:title" content=")[^"]*(")/, title);
        set(/(property="og:description" content=")[^"]*(")/, description);
        set(/(property="og:url" content=")[^"]*(")/, SITE.url + route);
        set(/(rel="canonical" href=")[^"]*(")/, SITE.url + route);
        return head + template.slice(headEnd);
      };
      const write = (file: string, content: string) => {
        const target = path.join(dist, file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, content);
      };

      for (const route of ROUTE_SEO) {
        if (route.path !== "/") write(`${route.path.slice(1)}.html`, render(route));
      }
      const notFound = render({ path: "/", title: `Page Not Found | ${SITE.seoSuffix}`, description: SITE.seoDescription });
      write("404.html", notFound.replace("<title>", '<meta name="robots" content="noindex" />\n    <title>'));
      const urls = ROUTE_SEO.map(r => `  <url><loc>${SITE.url}${r.path}</loc></url>`).join("\n");
      write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
      write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile(), seoPages()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
