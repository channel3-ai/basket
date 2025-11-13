import { ProductCard, type ProductData } from "@/components/ProductCard";

export type ProductGridProps = {
  products: ProductData[];
};

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

