import "server-only";

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { BusinessConfig } from "./types/business";

const BUSINESS_MD_PATH = path.join(process.cwd(), "BUSINESS.md");

export function loadBusinessConfig(): BusinessConfig {
  const raw = fs.readFileSync(BUSINESS_MD_PATH, "utf-8");
  const { data } = matter(raw);
  return data as BusinessConfig;
}
