"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { cn } from "~/lib/utils";
import type { PropertyImage } from "~/lib/data";

interface WatermarkConfig {
  enabled: boolean;
  position: string;
  sizePercentage: number;
  logoUrl: string;
}

interface ImageGalleryProps {
  images: PropertyImage[];
  title: string;
  watermarkConfig?: WatermarkConfig;
}

export function ImageGallery({ images, title, watermarkConfig }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loaded, setLoaded] = useState<boolean[]>(
    Array(images.length).fill(false),
  );
  const [watermarkedImages, setWatermarkedImages] = useState<PropertyImage[]>([]);
  const [isClient, setIsClient] = useState(false);

  // Function to apply watermark to an image
  const applyWatermark = (imageUrl: string, logoUrl: string, position: string, sizePercentage: number): Promise<string> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new window.Image();
      const logo = new window.Image();

      img.crossOrigin = 'anonymous';
      logo.crossOrigin = 'anonymous';

      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);

        logo.onload = () => {
          // Calculate watermark size
          const watermarkWidth = (img.width * sizePercentage) / 100;
          const aspectRatio = logo.height / logo.width;
          const watermarkHeight = watermarkWidth * aspectRatio;

          // Calculate position
          let x, y;
          const margin = 20;

          switch (position) {
            case 'northeast':
              x = img.width - watermarkWidth - margin;
              y = margin;
              break;
            case 'northwest':
              x = margin;
              y = margin;
              break;
            case 'southwest':
              x = margin;
              y = img.height - watermarkHeight - margin;
              break;
            case 'center':
              x = (img.width - watermarkWidth) / 2;
              y = (img.height - watermarkHeight) / 2;
              break;
            case 'southeast':
            default:
              x = img.width - watermarkWidth - margin;
              y = img.height - watermarkHeight - margin;
              break;
          }

          // Apply watermark with opacity
          if (ctx) {
            ctx.globalAlpha = 0.8; // 80% opacity for better visibility
            ctx.drawImage(logo, x, y, watermarkWidth, watermarkHeight);
          }

          resolve(canvas.toDataURL('image/jpeg', 0.9));
        };

        logo.onerror = () => {
          // If logo fails to load, return original image
          resolve(imageUrl);
        };

        logo.src = logoUrl;
      };

      img.onerror = () => {
        resolve(imageUrl);
      };

      img.src = imageUrl;
    });
  };

  // Detect client-side mounting to prevent hydration errors
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Process images with watermarks when watermarkConfig changes (client-side only)
  useEffect(() => {
    // Only run watermarking on client-side to prevent SSR/client mismatch
    if (!isClient) {
      return;
    }

    const processImages = async () => {
      if (!watermarkConfig?.enabled || !watermarkConfig.logoUrl || images.length === 0) {
        setWatermarkedImages(images);
        return;
      }

      const processed = await Promise.all(
        images.map(async (image) => {
          try {
            const watermarkedUrl = await applyWatermark(
              image.url,
              watermarkConfig.logoUrl,
              watermarkConfig.position,
              watermarkConfig.sizePercentage
            );
            return { ...image, url: watermarkedUrl };
          } catch (error) {
            console.error('Error applying watermark:', error);
            return image; // Return original if watermarking fails
          }
        })
      );

      setWatermarkedImages(processed);
    };

    void processImages();
  }, [images, watermarkConfig, isClient]);

  // Use watermarked images if available and client has mounted, otherwise use original images
  // This ensures server/client rendering consistency
  const imagesToDisplay = isClient && watermarkedImages.length > 0 ? watermarkedImages : images;

  // Make sure we have valid images
  const validImages = imagesToDisplay?.filter((img) => img.url && img.url !== "") || [];

  // Use a default placeholder if no valid images
  const defaultPlaceholder = "/suburban-dream.png";

  if (validImages.length === 0) {
    validImages.push({
      url: defaultPlaceholder,
      alt: title || "Property image",
    });
  }

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index);
  };

  const handleImageLoad = (index: number) => {
    setLoaded((prev) => {
      const newLoaded = [...prev];
      newLoaded[index] = true;
      return newLoaded;
    });
  };

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg">
        {validImages.map((image, index) => (
          <div
            key={index}
            className={cn(
              "absolute inset-0 transition-opacity duration-300",
              index === currentIndex
                ? "opacity-100"
                : "pointer-events-none opacity-0",
            )}
          >
            <Image
              src={image.url || "/placeholder.svg"}
              alt={image.alt || title}
              fill
              className="object-cover"
              priority={index === 0}
              onLoad={() => handleImageLoad(index)}
            />
            {!loaded[index] && (
              <div className="absolute inset-0 animate-pulse bg-muted" />
            )}
            {image.tag && (
              <Badge className="absolute bottom-4 left-4 bg-black/70 text-white">
                {image.tag}
              </Badge>
            )}
          </div>
        ))}

        {validImages.length > 1 && (
          <>
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-white/80 hover:bg-white"
              onClick={handlePrevious}
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-white/80 hover:bg-white"
              onClick={handleNext}
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </>
        )}
      </div>

      {validImages.length > 1 && (
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {validImages.map((image, index) => (
            <button
              key={index}
              className={cn(
                "relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border-2",
                index === currentIndex
                  ? "border-primary"
                  : "border-transparent",
              )}
              onClick={() => handleThumbnailClick(index)}
              aria-label={`View image ${index + 1}`}
            >
              <Image
                src={image.url || "/placeholder.svg"}
                alt={image.alt || `${title} - Thumbnail ${index + 1}`}
                fill
                className="object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
