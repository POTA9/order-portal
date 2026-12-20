export type ItemStatus = 'matched' | 'pending';

export type OrderProcessingStatus =
  | 'received'
  | 'in_progress'
  | 'awaiting_confirmation'
  | 'invoice_issued'
  | 'shipped';

export type PaymentStatus = 'unpaid' | 'awaiting_payment' | 'paid';

export interface Payer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface InvoiceInfo {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
}

export interface OrderData {
  number: string;
  paymentStatus: PaymentStatus;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: Payer;
  invoice: InvoiceInfo;
  items: OrderItem[];
  processingNote: string;
}

export interface StatusStageMeta {
  id: OrderProcessingStatus;
  step: number;
  label: string;
  shortLabel: string;
  summary: string;
  nextStep: string;
  requiresBuyerAction: boolean;
  buyerActionTitle?: string;
  buyerActionDescription?: string;
  defaultPaymentStatus: PaymentStatus;
  tone: 'slate' | 'blue' | 'amber' | 'indigo' | 'emerald';
}

export interface PaymentStatusMeta {
  id: PaymentStatus;
  label: string;
  description: string;
  tone: 'neutral' | 'amber' | 'emerald';
}
