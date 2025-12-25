"use client";

import { useState } from 'react';
import Image from 'next/image';

export default function Gallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div>
      <div className="mb-4">
        <Image src={active} alt="main" width={800} height={480} className="detail-image" />
      </div>

      <div className="flex gap-3">
        {images.map((img) => (
          <button key={img} onClick={() => setActive(img)} className="gallery-thumb">
            <Image src={img} alt="thumb" width={140} height={80} className="object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
}
