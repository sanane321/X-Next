'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Services from '../../views/Services';

export default function ServicesPage() {
  const router = useRouter();
  
  const handleNavigate = (pathOrHash: string) => {
    const route = pathOrHash.replace(/^#\//, '').replace(/^\//, '');
    const cleanPath = route === 'home' || route === '' ? '/' : `/${route}`;
    router.push(cleanPath);
  };

  return <Services onNavigate={handleNavigate} />;
}
