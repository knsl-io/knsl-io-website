import { type APIRoute } from "astro";
import { siteInfo } from "../lib/site";

/** The site's pages; a list this short needs no integration, and it keeps the sitemap at /sitemap.xml. */
const pages = ["", "/about", "/contact", "/terms-of-service", "/privacy-policy", "/cookie-policy"];

export const GET: APIRoute = () => {
    const urls = pages
        .map((page) => `<url><loc>${siteInfo.baseUrl}${page}</loc><changefreq>monthly</changefreq><priority>${page === "" ? 1 : 0.5}</priority></url>`)
        .join("");
    return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`, {
        headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
};
