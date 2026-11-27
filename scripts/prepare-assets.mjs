import fs from "node:fs/promises";
import sharp from "sharp";
await fs.mkdir("public/images/profile", { recursive: true });
await fs.mkdir("public/resume", { recursive: true });
await sharp("gayu.jpeg")
  .rotate()
  .resize({ width: 1000, withoutEnlargement: true })
  .webp({ quality: 88 })
  .toFile("public/images/profile/gayathri.webp");
console.log("Optimized portrait created.");
