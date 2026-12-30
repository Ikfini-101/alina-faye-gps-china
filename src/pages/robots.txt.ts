import type { APIRoute } from "astro";
import { withBase } from "@/config/gps";

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site || "https://alina-faye-gps-china.pages.dev";
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${new URL(withBase("/sitemap-index.xml"), baseUrl).href}
`;

  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
