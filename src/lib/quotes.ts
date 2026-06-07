import fs from "fs";
import path from "path";
import type { Quote } from "./types";

const QUOTES_FILE = path.join(process.cwd(), "content", "quotes", "quotes.json");

export function getQuotes(): Quote[] {
  if (!fs.existsSync(QUOTES_FILE)) return [];

  const raw = fs.readFileSync(QUOTES_FILE, "utf8");
  const data = JSON.parse(raw) as {
    quotes: Omit<Quote, "id">[];
  };

  return data.quotes.map((quote, index) => ({
    id: String(index + 1),
    ...quote,
  }));
}
