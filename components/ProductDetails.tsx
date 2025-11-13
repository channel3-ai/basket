"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { ProductData } from "@/components/ProductCard";

export type ProductDetailsProps = {
  product: ProductData;
};

export function ProductDetails({ product }: ProductDetailsProps) {
  const router = useRouter();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      {/* Close button */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="hover:bg-accent"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </Button>
        </div>
      </div>

      {/* Product details content */}
      <div className="container mx-auto px-4 py-8">
        <div className="product-details-layout">
          {/* Image gallery section */}
          <div className="product-images-section">
            {/* Main image */}
            <Card className="mb-4 overflow-hidden">
              <div
                className="aspect-square w-full"
                style={{ backgroundColor: product.images[selectedImageIndex] }}
              />
            </Card>

            {/* Thumbnail selector */}
            {product.images.length > 1 && (
              <div className="thumbnail-grid">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={cn(
                      "thumbnail-button",
                      selectedImageIndex === index && "thumbnail-selected"
                    )}
                  >
                    <div
                      className="aspect-square w-full rounded-md"
                      style={{ backgroundColor: image }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info section */}
          <div className="product-info-section">
            <div className="space-y-6">
              {/* Brand */}
              <div>
                <p className="text-muted-foreground text-sm uppercase tracking-wider">
                  {product.brand}
                </p>
              </div>

              {/* Title */}
              <div>
                <h1 className="text-3xl font-semibold leading-tight md:text-4xl">
                  {product.title}
                </h1>
              </div>

              {/* Price */}
              <div>
                <p className="text-2xl font-semibold">
                  ${product.price.toLocaleString()}
                </p>
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider mb-3">
                  Description
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <Separator />

              {/* Dimensions */}
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider mb-3">
                  Dimensions
                </h2>
                <p className="text-foreground/80">
                  {product.dimensions}
                </p>
              </div>

              {/* Add to cart button (placeholder for future) */}
              <div className="pt-4">
                <Button size="lg" className="w-full md:w-auto px-12">
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

