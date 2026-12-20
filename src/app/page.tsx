import React from 'react';
import rawOrderData from '@/data/order.json';
import type { OrderData } from '@/types/order';
import { OrderPortalClient } from '@/components/OrderPortalClient';

const orderData = rawOrderData as OrderData;

export default function HomePage() {
  return <OrderPortalClient order={orderData} />;
}
