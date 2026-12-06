import { categoryById } from "@/data/categories";
import type { Product } from "@/data/types";

/** Lower-case, strip accents, treat "×" as "x" and join "4 x 8" into "4x8". */
export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/×/g, "x")
    .replace(/(\d)\s*x\s*(\d)/g, "$1x$2")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const haystacks = new Map<string, string>();

function haystack(product: Product) {
  let text = haystacks.get(product.id);
  if (text === undefined) {
    text = normalize(
      [
        product.name,
        categoryById[product.categoryId].name,
        product.brand ?? "",
        product.size ?? "",
        ...product.keywords,
      ].join(" "),
    );
    haystacks.set(product.id, text);
  }
  return text;
}

/** A word matches as typed or without a plural ending ("doors" → "door", "boxes" → "box"). */
function wordMatches(text: string, word: string) {
  if (text.includes(word)) return true;
  if (word.length > 3 && word.endsWith("es") && text.includes(word.slice(0, -2))) return true;
  if (word.length > 3 && word.endsWith("s") && text.includes(word.slice(0, -1))) return true;
  return false;
}

/** Every word in the query has to appear somewhere in the product's name, department, brand, size or keywords. */
export function matchesQuery(product: Product, query: string) {
  const words = normalize(query).split(" ").filter(Boolean);
  if (words.length === 0) return true;
  const text = haystack(product);
  return words.every((word) => wordMatches(text, word));
}
