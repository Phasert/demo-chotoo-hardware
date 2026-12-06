/**
 * Tiny window-event bridge so controls outside the catalogue (the hero) can
 * search products or open a product dialog without lifting state to the page.
 */
export const SEARCH_EVENT = "chotoo:search";
export const PRODUCT_EVENT = "chotoo:product";

export interface ProductRequest {
  productId: string;
  /** Element that receives focus again when the dialog closes. */
  trigger: HTMLElement;
}

export function requestSearch(query: string) {
  window.dispatchEvent(new CustomEvent<string>(SEARCH_EVENT, { detail: query }));
}

export function requestProduct(detail: ProductRequest) {
  window.dispatchEvent(new CustomEvent<ProductRequest>(PRODUCT_EVENT, { detail }));
}
