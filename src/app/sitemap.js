import { getAllPosts } from "../lib/blog";

const BASE = "https://wiissal-portfolio.vercel.app";

export default function sitemap() {
  const pages = ["", "/projects", "/blog", "/contact"].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
  }));

  const posts = getAllPosts().map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...pages, ...posts];
}