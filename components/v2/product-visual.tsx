import Image from "next/image";
import type { ProductVisual as Visual } from "./product-utils";
export function ProductVisual({image, sizes, priority = false, compact = false}: {image: Visual; sizes: string; priority?: boolean; compact?: boolean}) {
  return <div className="cinematic-product-visual">
    {image.src ? <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority}/> : <div className="cinematic-photo-pending"><span>Product photograph</span><strong>Available on request</strong></div>}
    {!compact && image.src && <span className="cinematic-image-caption">{image.caption}</span>}
  </div>;
}
