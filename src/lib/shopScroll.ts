const SHOP_KEY = "shop:scrollY";

export function saveScrollPosition(key: string) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(key, String(window.scrollY));
}

export function saveShopScrollPosition() {
  saveScrollPosition(SHOP_KEY);
}

export function restoreShopScrollPosition(key: string = SHOP_KEY) {
  if (typeof window === "undefined") return;
  const saved = sessionStorage.getItem(key);
  if (saved === null) return;
  sessionStorage.removeItem(key);
  const y = Number(saved);
  requestAnimationFrame(() => window.scrollTo(0, y));
  window.setTimeout(() => window.scrollTo(0, y), 60);
  window.setTimeout(() => window.scrollTo(0, y), 200);
}
