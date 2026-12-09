import { Suspense } from "react";
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";
import { Star, ChevronRight } from "lucide-react";
import Link from "next/link";
import {
  getAllActiveProductIds,
  getProductById,
  getRelatedProducts,
} from "@/lib/services/product.service";
import { ProductDetailControls } from "@/components/store/ProductDetailControls";
import { ProductCard } from "@/components/store/ProductCard";
import { BackButton } from "@/components/store/BackButton";
import { CollapsibleSection } from "@/components/store/CollapsibleSection";
import { ProductReviewsSection } from "@/components/store/ProductReviewsSection";
import { TrackRecentlyViewed } from "@/components/store/TrackRecentlyViewed";
import { RecentlyViewedSection } from "@/components/store/RecentlyViewedSection";

export async function generateStaticParams() {
  const ids = await getAllActiveProductIds(10);
  return ids.map((id) => ({ id }));
}

async function getCachedProduct(id: string) {
  "use cache";
  cacheLife({ revalidate: 60 });

  try {
    return await getProductById(id);
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message === "INVALID_ID" || error.message === "PRODUCT_NOT_FOUND")
    ) {
      return null;
    }
    throw error;
  }
}

async function getCachedRelatedProducts(productId: string, category: string) {
  "use cache";
  cacheLife({ revalidate: 60 });
  return getRelatedProducts(productId, category, 4);
}

async function RelatedProductsSection({
  productId,
  category,
}: {
  productId: string;
  category: string;
}) {
  const related = await getCachedRelatedProducts(productId, category);
  if (related.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-zinc-900">Related Products</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((item) => (
          <ProductCard key={item._id} product={item} />
        ))}
      </div>
    </section>
  );
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getCachedProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-10">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-stone-500"
      >
        <Link href="/" className="transition hover:text-[#141413]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-stone-400" />
        <Link href="/products" className="transition hover:text-[#141413]">
          Products
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-stone-400" />
        <Link
          href={`/categories/${product.category}`}
          className="capitalize transition hover:text-[#141413]"
        >
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-stone-400" />
        <span className="line-clamp-1 font-semibold text-[#141413]">
          {product.name}
        </span>
      </nav>

      <ProductDetailControls product={product} />
      <TrackRecentlyViewed product={product} />

      <CollapsibleSection title="Product Specifications & Rating" defaultOpen>
        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-zinc-500">Brand</dt>
            <dd className="font-semibold text-zinc-900">{product.brand}</dd>
          </div>
          <div>
            <dt className="text-zinc-500">Category</dt>
            <dd className="font-semibold capitalize text-zinc-900">
              {product.category} / {product.subCategory}
            </dd>
          </div>
          <div>
            <dt className="text-zinc-500">Customer Rating</dt>
            <dd className="flex items-center gap-1 font-semibold text-zinc-900">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)} ({product.numReviews} reviews)
            </dd>
          </div>
        </dl>
      </CollapsibleSection>

      <Suspense
        fallback={
          <div className="h-48 animate-pulse rounded-xl bg-zinc-100" />
        }
      >
        <ProductReviewsSection
          productId={product._id}
          rating={product.rating}
          numReviews={product.numReviews}
        />
      </Suspense>

      <Suspense
        fallback={
          <div className="h-56 animate-pulse rounded-xl bg-zinc-100" />
        }
      >
        <RelatedProductsSection
          productId={product._id}
          category={product.category}
        />
      </Suspense>

      <RecentlyViewedSection excludeId={product._id} />
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="h-96 animate-pulse rounded-xl bg-zinc-100" />
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
