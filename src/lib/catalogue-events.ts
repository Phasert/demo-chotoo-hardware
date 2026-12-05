import type { CategoryId } from "@/data/types";

/**
 * Tiny window-event bridge so controls outside the catalogue (the hero) can
 * filter products or open a product dialog without lifting state to the page.
 */
export const CATEGORY_EVENT = "chotoo:category";
export const PRODUCT_EVENT = "chotoo:product";

export interface ProductRequest {
  productId: string;
  /** Element that receives focus again when the dialog closes. */
  trigger: HTMLElement;
}

export function requestCategory(id: CategoryId) {
  window.dispatchEvent(new CustomEvent<CategoryId>(CATEGORY_EVENT, { detail: id }));
}

export function requestProduct(detail: ProductRequest) {
  window.dispatchEvent(new CustomEvent<ProductRequest>(PRODUCT_EVENT, { detail }));
}
