import React from 'react';
import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import type { PaymentStatus } from '@/types/order';
import { formatRubFromKopecks, pluralizePositions } from '@/lib/format';
import { PaymentStatusBadge } from '@/components/StatusBadge';
import { PAYMENT_STATUS_META } from '@/data/statuses';

interface OrderSummaryCardProps {
  totalKopecks: number;
  processedCount: number;
  totalCount: number;
  paymentStatus: PaymentStatus;
}

export function OrderSummaryCard({
  totalKopecks,
  processedCount,
  totalCount,
  paymentStatus,
}: OrderSummaryCardProps) {
  const pendingCount = totalCount - processedCount;
  const percent = Math.round((processedCount / totalCount) * 100);
  const paymentMeta = PAYMENT_STATUS_META[paymentStatus];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Итог по подобранным позициям ({processedCount} из {totalCount})
          </p>
          <p className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl tabular-nums">
            {formatRubFromKopecks(totalKopecks)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Учебная сумма; отдельное начисление НДС не предусмотрено
          </p>
        </div>
      </div>

      {/* Warning that total can change */}
      {pendingCount > 0 && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 p-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div className="text-xs leading-relaxed text-amber-900">
            <span className="font-semibold">Итог предварительный и может измениться.</span>{' '}
            {pendingCount} {pluralizePositions(pendingCount)} ещё ожидает подбора у поставщиков и{' '}
            <span className="font-medium">не включена</span> в эту сумму. Это не бесплатный товар и не ошибка.
          </div>
        </div>
      )}

      {/* Matching progress */}
      <div className="mt-4 border-t border-slate-100 pt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-700">Подбор номенклатуры</span>
          <span className="font-semibold text-slate-900 tabular-nums">
            {processedCount} / {totalCount} ({percent}%)
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="mt-2.5 flex flex-wrap gap-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            Подобрано: <strong className="font-semibold text-slate-900">{processedCount}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-amber-600" />
            Ожидает подбора: <strong className="font-semibold text-slate-900">{pendingCount}</strong>
          </span>
        </div>
      </div>

      {/* Separate payment status */}
      <div className="mt-4 border-t border-slate-100 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-500">Статус оплаты</span>
          <PaymentStatusBadge status={paymentStatus} />
        </div>
        <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
          {paymentMeta.description}
        </p>
      </div>
    </section>
  );
}
