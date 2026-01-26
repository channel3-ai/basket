"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { cn, truncateText } from "@/lib/utils";
import type { Product } from "@channel3/sdk/resources/products";

export type ProductCardProps = {
  product: Product;
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  const handleClick = () => {
    // Save current scroll position before navigating
    if (typeof window !== "undefined") {
      sessionStorage.setItem("scrollPosition", window.scrollY.toString());
    }
  };

  const displayTitle = truncateText(product.title);
  
  // Use the images array to get the main product image
  const mainImage = product.images?.find(img => img.is_main_image) ?? product.images?.[0];
  const imageUrl = mainImage?.url;
  const imageAlt = mainImage?.alt_text ?? product.title;

  return (
    <Link href={`/product/${product.id}`} onClick={handleClick}>
      <Card className={cn("overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full flex flex-col", className)}>
        <CardContent className="p-0 flex flex-col h-full">
          <div className="aspect-square w-full relative bg-muted">
            {imageUrl ? (
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              loading="lazy"
            />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                No image
              </div>
            )}
          </div>
          <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
            <div className="space-y-1">
              <h3 className="font-semibold text-sm leading-tight line-clamp-2 h-[2.5rem]">
                {displayTitle}
              </h3>
              <p className="text-muted-foreground text-xs uppercase tracking-wider">
                {product.brand_name}
              </p>
            </div>
            <p className="font-semibold text-base">
              ${product.price.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

