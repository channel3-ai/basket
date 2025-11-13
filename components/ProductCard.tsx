import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type ProductData = {
  id: string;
  title: string;
  brand: string;
  price: number;
  color: string;
  images: string[];
  description: string;
  dimensions: string;
};

export type ProductCardProps = {
  product: ProductData;
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <Card className={cn("overflow-hidden shadow-sm hover:shadow-md transition-shadow", className)}>
        <CardContent className="p-0">
          <div
            className="aspect-square w-full"
            style={{ backgroundColor: product.color }}
          />
          <div className="p-4 space-y-2">
            <div className="space-y-1">
              <h3 className="font-semibold text-sm leading-tight line-clamp-2">
                {product.title}
              </h3>
              <p className="text-muted-foreground text-xs uppercase tracking-wider">
                {product.brand}
              </p>
            </div>
            <p className="font-semibold text-base">
              ${product.price.toLocaleString()}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

