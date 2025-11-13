"use client";

import { useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ProductImageGalleryProps = {
  images: string[];
  title: string;
};

export function ProductImageGallery({ images, title }: ProductImageGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="product-images-section">
      {/* Main image */}
      <Card className="mb-4 overflow-hidden">
        <div className="aspect-square w-full relative bg-muted">
          <Image
            src={images[selectedImageIndex]}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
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
                  alt={`${title} view ${index + 1}`}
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
  );
}

