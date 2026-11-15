"use client";

import { useEffect } from "react";
import { restoreShopScrollPosition } from "@/lib/shopScroll";

export default function ShopScrollRestore({ storageKey }: { storageKey?: string }) {
  useEffect(() => {
    restoreShopScrollPosition(storageKey);
  }, [storageKey]);

  return null;
}
