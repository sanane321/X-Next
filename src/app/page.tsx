'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Home from '../views/Home';

export default function Page() {
  const router = useRouter();
  
  const handleNavigate = (pathOrHash: string) => {
    const route = pathOrHash.replace(/^#\//, '').replace(/^\//, '');
    const cleanPath = route === 'home' || route === '' ? '/' : `/${route}`;
    router.push(cleanPath);
  };

  return <Home onNavigate={handleNavigate} />;
}
