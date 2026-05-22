'use client';

import React from 'react';
import Products from '../../views/Products';
import { useApp } from '../../context/AppContext';

export default function ProductsPage() {
  const { addNewInquiry } = useApp();

  return <Products onAddNewInquiry={addNewInquiry} />;
}
