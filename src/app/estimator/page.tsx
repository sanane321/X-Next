'use client';

import React from 'react';
import Estimator from '../../views/Estimator';
import { useApp } from '../../context/AppContext';

export default function EstimatorPage() {
  const { inquiries, addNewInquiry, dismissInquiry } = useApp();

  return (
    <Estimator 
      inquiries={inquiries}
      onAddNewInquiry={addNewInquiry}
      onDismissInquiry={dismissInquiry}
    />
  );
}
