'use client';

import { useEffect, useState } from 'react';
import type { ViewportTier } from '@/types/universe';

export function useViewportTier(): ViewportTier {
  const [tier, setTier] = useState<ViewportTier>('desktop');

  useEffect(() => {
    const compute = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setTier('mobile');
      } else if (width < 1024) {
        setTier('tablet');
      } else {
        setTier('desktop');
      }
    };

    compute();
    window.addEventListener('resize', compute, { passive: true });
    return () => window.removeEventListener('resize', compute);
  }, []);

  return tier;
}
