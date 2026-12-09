"use client";

import { useEffect } from "react";
import type { ProductDTO } from "@/types";
import { useRecentlyViewedStore } from "@/lib/stores/recently-viewed.store";

export function TrackRecentlyViewed({ product }: { product: ProductDTO }) {
  const recordView = useRecentlyViewedStore((s) => s.recordView);

  useEffect(() => {
    recordView(product);
  }, [product, recordView]);

  return null;
}
