import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductClosing } from "@/components/product/ProductClosing";
import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductOverview } from "@/components/product/ProductOverview";
import { ProductRelated } from "@/components/product/ProductRelated";
import {
  getCatalogueCategory,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/catalogue";
import { pageMetadata } from "@/lib/seo";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * The slug is resolved before the response begins so metadata is written only
 * for a published piece. The Proxy rejects unknown slugs with a real 404 before
 * this page renders; `notFound()` below remains the safety net. No
 * `generateStaticParams` is exported while the verified catalogue is empty —
 * add one returning `catalogueProducts.map(({ slug }) => ({ slug }))` with the
 * first published piece so product pages prerender.
 */
export const instant = false;

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Piece not found",
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    title: product.name,
    description: product.summary,
    path: `/furniture/${slug}`,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCatalogueCategory(product.room);
  const roomName = category?.name ?? "Furniture";
  const related = getRelatedProducts(product);

  return (
    <>
      <ProductOverview
        product={product}
        roomName={roomName}
        roomHref={`/furniture#${product.room}`}
      />
      <ProductDetails product={product} />
      <ProductRelated products={related} roomName={roomName} />
      <ProductClosing product={product} />
    </>
  );
}
