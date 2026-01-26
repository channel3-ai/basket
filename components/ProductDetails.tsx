"use client";

import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { ProductDetail } from "@channel3/sdk/resources/products";
import { ProductImageGallery } from "@/components/ProductImageGallery";
import { ProductCloseButton } from "@/components/ProductCloseButton";

export type ProductDetailsProps = {
  product: ProductDetail;
};

export function ProductDetails({ product }: ProductDetailsProps) {
  const router = useRouter();
  
  // Get available images from the images array, fallback to variant images
  const images = product.images && product.images.length > 0
    ? product.images.map(img => img.url)
    : product.variants && product.variants.length > 0
    ? product.variants.map(v => v.image_url)
    : [];

  return (
    <div className="min-h-screen bg-background">
      {/* Close button */}
      <ProductCloseButton />

      {/* Product details content */}
      <div className="container mx-auto px-4 py-8">
        <div className="product-details-layout">
          {/* Image gallery section */}
          <ProductImageGallery images={images} title={product.title} />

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

              {/* Price and Availability */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <p className="text-2xl font-semibold">
                    {product.price.currency} ${product.price.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  {product.price.compare_at_price && product.price.compare_at_price > product.price.price && (
                    <p className="text-lg text-muted-foreground line-through">
                      ${product.price.compare_at_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  )}
                </div>
                <div className={cn(
                  "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium",
                  product.availability === "InStock" && "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
                  product.availability === "LimitedAvailability" && "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
                  product.availability === "PreOrder" && "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
                  product.availability === "BackOrder" && "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
                  (product.availability === "SoldOut" || product.availability === "OutOfStock") && "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
                  product.availability === "Discontinued" && "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400",
                  product.availability === "Unknown" && "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400"
                )}>
                  {product.availability === "InStock" && "In Stock"}
                  {product.availability === "LimitedAvailability" && "Limited Availability"}
                  {product.availability === "PreOrder" && "Pre-Order"}
                  {product.availability === "BackOrder" && "Back Order"}
                  {product.availability === "SoldOut" && "Sold Out"}
                  {product.availability === "OutOfStock" && "Out of Stock"}
                  {product.availability === "Discontinued" && "Discontinued"}
                  {product.availability === "Unknown" && "Availability Unknown"}
                </div>
              </div>

              {/* View Product Button */}
              <div>
                <Button 
                  size="lg" 
                  className="w-full"
                  asChild
                >
                  <a href={product.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    View Product
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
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

              {/* Gender */}
              {product.gender && (
                <>
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wider mb-3">
                      Gender
                    </h2>
                    <p className="text-foreground/80 capitalize">
                      {product.gender}
                    </p>
                  </div>
                  <Separator />
                </>
              )}

              {/* Materials */}
              {product.materials && product.materials.length > 0 && (
                <>
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wider mb-3">
                      Materials
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {product.materials.map((material, index) => (
                        <span key={index} className="text-foreground/80 bg-muted px-3 py-1 rounded-full text-sm">
                          {material}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Separator />
                </>
              )}

              {/* Key Features */}
              {product.key_features && product.key_features.length > 0 && (
                <>
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wider mb-3">
                      Key Features
                    </h2>
                    <ul className="space-y-2">
                      {product.key_features.map((feature, index) => (
                        <li key={index} className="text-foreground/80 flex items-start">
                          <span className="mr-2">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Separator />
                </>
              )}

              {/* Variants */}
              {product.variants && product.variants.length > 0 && (
                <>
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wider mb-3">
                      Available Variants
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {product.variants.map((variant, index) => (
                        <button
                          key={index}
                          onClick={() => router.replace(`/product/${variant.product_id}`)}
                          className="group border border-border rounded-lg overflow-hidden hover:border-primary transition-colors text-left"
                        >
                          <div className="aspect-square relative bg-muted">
                            <Image
                              src={variant.image_url}
                              alt={variant.title}
                              fill
                              className="object-cover"
                              sizes="150px"
                            />
                          </div>
                          <div className="p-2">
                            <p className="text-xs text-foreground/80 group-hover:text-foreground line-clamp-2">
                              {variant.title}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <Separator />
                </>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

