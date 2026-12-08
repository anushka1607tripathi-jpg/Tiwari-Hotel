import React, { useState } from 'react';
import { SweetVisualKey } from '../data/sweets';
import { SweetArtwork } from './SweetArtwork';

interface ProductPhotoProps {
  src: string;
  alt: string;
  visualKey: SweetVisualKey;
  name: string;
  objectPosition?: string;
}

export const ProductPhoto: React.FC<ProductPhotoProps> = ({
  src,
  alt,
  visualKey,
  name,
  objectPosition = 'object-center',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <SweetArtwork visualKey={visualKey} name={name} />;
  }

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#F8F1E5]">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${objectPosition} transition-transform duration-300 group-hover:scale-[1.04]`}
      />
    </div>
  );
};
