'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Layers } from 'lucide-react';
import type { ImageAssetKey } from '@/lib/studio-data';

import heroStudioImg from '@/src/assets/images/hero_web_studio_1795701511560.jpg';
import workFintechImg from '@/src/assets/images/work_fintech_platform_1795701511684.jpg';
import workCommerceImg from '@/src/assets/images/work_commerce_system_1795701512491.jpg';
import workDesignSystemImg from '@/src/assets/images/work_design_system_1795701513168.jpg';

const IMAGE_ASSETS: Record<ImageAssetKey, StaticImageData> = {
  hero_studio: heroStudioImg,
  work_fintech: workFintechImg,
  work_commerce: workCommerceImg,
  work_design_system: workDesignSystemImg,
};

interface ResilientImageProps {
  assetKey: ImageAssetKey;
  alt: string;
  fallbackTitle?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}

export default function ResilientImage({
  assetKey,
  alt,
  fallbackTitle,
  priority = false,
  className = 'object-cover',
  sizes = '(max-width: 768px) 100vw, 50vw',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const src = IMAGE_ASSETS[assetKey];

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/70 text-slate-500 p-6 text-center"
      >
        <Layers className="w-7 h-7 text-slate-400 mb-3" aria-hidden="true" />
        <p className="text-sm font-medium text-slate-700">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
