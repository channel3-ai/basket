"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { Product } from "@channel3/sdk/resources/products";

export type ProductDetailsProps = {
  product: Product;
};

export function ProductDetails({ product }: ProductDetailsProps) {
  const router = useRouter();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  // Get available images - use variants if available, otherwise just the main image
  const images = product.variants && product.variants.length > 0
    ? [product.image_url, ...product.variants.map(v => v.image_url)]
    : [product.image_url];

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
              <div className="aspect-square w-full relative bg-muted">
                <Image
                  src={images[selectedImageIndex]}
                  alt={product.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </Card>

            {/* Thumbnail selector */}
            {images.length > 1 && (
              <div className="thumbnail-grid">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={cn(
                      "thumbnail-button",
                      selectedImageIndex === index && "thumbnail-selected"
                    )}
                  >
                    <div className="aspect-square w-full rounded-md relative overflow-hidden bg-muted">
                      <Image
                        src={image}
                        alt={`${product.title} view ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="100px"
                      />
                    </div>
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
                  {product.brand_name}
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
                  ${product.price.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>

              <Separator />

              {/* Description */}
              {product.description && (
                <>
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wider mb-3">
                      Description
                    </h2>
                    <p className="text-foreground/80 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                  <Separator />
                </>
              )}

              {/* Categories */}
              {product.categories && product.categories.length > 0 && (
                <>
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wider mb-3">
                      Categories
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {product.categories.map((category, index) => (
                        <span key={index} className="text-foreground/80 bg-muted px-3 py-1 rounded-full text-sm">
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Separator />
                </>
              )}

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

