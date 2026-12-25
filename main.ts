import { copyFile, readFile } from "node:fs/promises";

const data = JSON.parse(await readFile("POSTS.json", "utf8")) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must contain 1-4 posts");
}
for (const post of data.posts) {
  if (typeof post !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`Invalid X post URL: ${String(post)}`);
  }
}
await copyFile("POSTS.json", "output.json");
console.log(data.posts.join("\n"));
