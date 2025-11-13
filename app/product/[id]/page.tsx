import { Suspense } from "react";
import { getProductById } from "@/lib/product";
import { ProductDetails } from "@/components/ProductDetails";
import { notFound } from "next/navigation";
import { Shimmer } from "@/components/ai-elements/shimmer";

type PageProps = {
  params: Promise<{ id: string }>;
};

async function ProductPageWrapper({ params }: PageProps) {
  const { id } = await params;
  
  if (!id || id.trim() === "") {
    notFound();
  }

  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductDetails product={product} />;
}

export default function ProductPage({ params }: PageProps) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Shimmer className="text-sm text-muted-foreground font-normal" duration={2.5} spread={3}>
          Loading product...
        </Shimmer>
      </div>
    }>
      <ProductPageWrapper params={params} />
    </Suspense>
  );
}

