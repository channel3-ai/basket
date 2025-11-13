import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/ProductDetails";
import { PLACEHOLDER_PRODUCTS } from "@/lib/placeholder-data";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  
  // Find product by ID from placeholder data
  // TODO: Replace with API call in production
  const product = PLACEHOLDER_PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return <ProductDetails product={product} />;
}

// Generate static params for all products (optional, for static generation)
export async function generateStaticParams() {
  return PLACEHOLDER_PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

