import React from 'react';
import { CheckCircle2, Clock, FileText, PackageCheck, Truck, Wallet } from 'lucide-react';
import type { OrderProcessingStatus, PaymentStatus } from '@/types/order';
import { PAYMENT_STATUS_META, PROCESSING_STAGES } from '@/data/statuses';

interface ProcessingBadgeProps {
  status: OrderProcessingStatus;
  className?: string;
}

const STAGE_STYLE_MAP: Record<OrderProcessingStatus, string> = {
  received: 'bg-slate-100 text-slate-700 border-slate-200',
  in_progress: 'bg-blue-50 text-blue-700 border-blue-200',
  awaiting_confirmation: 'bg-amber-50 text-amber-800 border-amber-200',
  invoice_issued: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  shipped: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const STAGE_ICON_MAP: Record<OrderProcessingStatus, React.ReactNode> = {
  received: <Clock className="h-3.5 w-3.5 shrink-0" />,
  in_progress: <Clock className="h-3.5 w-3.5 shrink-0" />,
  awaiting_confirmation: <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />,
  invoice_issued: <FileText className="h-3.5 w-3.5 shrink-0" />,
  shipped: <Truck className="h-3.5 w-3.5 shrink-0" />,
};

export function ProcessingStatusBadge({ status, className = '' }: ProcessingBadgeProps) {
  const stage = PROCESSING_STAGES.find((s) => s.id === status) ?? PROCESSING_STAGES[1];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${STAGE_STYLE_MAP[status]} ${className}`}
    >
      {STAGE_ICON_MAP[status]}
      <span>{stage.label}</span>
    </span>
  );
}

interface PaymentBadgeProps {
  status: PaymentStatus;
  className?: string;
}

const PAYMENT_STYLE_MAP: Record<PaymentStatus, string> = {
  unpaid: 'bg-slate-100 text-slate-700 border-slate-200',
  awaiting_payment: 'bg-amber-50 text-amber-800 border-amber-200',
  paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export function PaymentStatusBadge({ status, className = '' }: PaymentBadgeProps) {
  const meta = PAYMENT_STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${PAYMENT_STYLE_MAP[status]} ${className}`}
    >
      <Wallet className="h-3.5 w-3.5 shrink-0" />
      <span>{meta.label}</span>
    </span>
  );
}

interface ItemBadgeProps {
  matched: boolean;
}

export function ItemStatusBadge({ matched }: ItemBadgeProps) {
  if (matched) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
        <PackageCheck className="h-3.5 w-3.5 shrink-0" />
        <span>Подобрано</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
      <Clock className="h-3.5 w-3.5 shrink-0" />
      <span>Ожидает подбора</span>
    </span>
  );
}
