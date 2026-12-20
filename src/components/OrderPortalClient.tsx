'use client';

import React, { useMemo, useState } from 'react';
import type { OrderData, OrderProcessingStatus, PaymentStatus } from '@/types/order';
import { PROCESSING_STAGES } from '@/data/statuses';
import { Header } from '@/components/Header';
import { DemoControls } from '@/components/DemoControls';
import { OrderTimeline } from '@/components/OrderTimeline';
import { ActionBanner } from '@/components/ActionBanner';
import { OrderSummaryCard } from '@/components/OrderSummaryCard';
import { InvoiceCard } from '@/components/InvoiceCard';
import { PayerDetailsCard } from '@/components/PayerDetailsCard';
import { OrderItemsSection } from '@/components/OrderItemsSection';
import { PaymentStatusBadge, ProcessingStatusBadge } from '@/components/StatusBadge';

interface OrderPortalClientProps {
  order: OrderData;
}

const DEFAULT_PROCESSING_STATUS: OrderProcessingStatus = 'in_progress';

export function OrderPortalClient({ order }: OrderPortalClientProps) {
  const [processingStatus, setProcessingStatus] = useState<OrderProcessingStatus>(
    DEFAULT_PROCESSING_STATUS
  );
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(order.paymentStatus);
  const [confirmedDemo, setConfirmedDemo] = useState(false);

  const currentStage = useMemo(
    () =>
      PROCESSING_STAGES.find((stage) => stage.id === processingStatus) ??
      PROCESSING_STAGES[1],
    [processingStatus]
  );

  // Считаем контрольные показатели напрямую по позициям из order.json
  const metrics = useMemo(() => {
    let matchedCount = 0;
    let totalKopecks = 0;
    for (const item of order.items) {
      if (item.status === 'matched' && item.lineTotalKopecks !== null) {
        matchedCount += 1;
        totalKopecks += item.lineTotalKopecks;
      }
    }
    const totalCount = order.items.length;
    return {
      matchedCount,
      pendingCount: totalCount - matchedCount,
      totalCount,
      totalKopecks,
    };
  }, [order.items]);

  const isDefaultState =
    processingStatus === DEFAULT_PROCESSING_STATUS &&
    paymentStatus === order.paymentStatus &&
    !confirmedDemo;

  const handleChangeProcessing = (nextStatus: OrderProcessingStatus) => {
    setProcessingStatus(nextStatus);
    if (nextStatus !== 'awaiting_confirmation') {
      setConfirmedDemo(false);
    }
    const nextStage = PROCESSING_STAGES.find((s) => s.id === nextStatus);
    if (nextStage) {
      setPaymentStatus(nextStage.defaultPaymentStatus);
    }
  };

  const handleConfirmDemo = () => {
    setConfirmedDemo(true);
    setProcessingStatus('invoice_issued');
    setPaymentStatus('awaiting_payment');
  };

  const handleReset = () => {
    setProcessingStatus(DEFAULT_PROCESSING_STATUS);
    setPaymentStatus(order.paymentStatus);
    setConfirmedDemo(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header orderNumber={order.number} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Demo Switcher */}
        <DemoControls
          processingStatus={processingStatus}
          paymentStatus={paymentStatus}
          isDefaultState={isDefaultState}
          onChangeProcessing={handleChangeProcessing}
          onChangePayment={setPaymentStatus}
          onReset={handleReset}
        />

        {/* Order Heading & Independent Status Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Заявка на поставку
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl tabular-nums">
              № {order.number}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {order.payer.name} · Подобрано {metrics.matchedCount} из {metrics.totalCount} позиций
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-col items-start gap-1 sm:items-end">
              <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Обработка
              </span>
              <ProcessingStatusBadge status={processingStatus} />
            </div>
            <div className="flex flex-col items-start gap-1 sm:items-end">
              <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Оплата
              </span>
              <PaymentStatusBadge status={paymentStatus} />
            </div>
          </div>
        </div>

        {/* Two-column layout: Timeline + Banner on left, Summary + Invoice + Payer on right */}
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6 min-w-0">
            <OrderTimeline currentStatus={processingStatus} />

            <ActionBanner
              stage={currentStage}
              invoiceFilename={order.invoice.filename}
              invoiceUrl={order.invoice.url}
              confirmedDemo={confirmedDemo}
              onConfirmDemo={handleConfirmDemo}
            />

            <OrderItemsSection
              items={order.items}
              totalKopecks={metrics.totalKopecks}
              processedCount={metrics.matchedCount}
              totalCount={metrics.totalCount}
            />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
            <OrderSummaryCard
              totalKopecks={metrics.totalKopecks}
              processedCount={metrics.matchedCount}
              totalCount={metrics.totalCount}
              paymentStatus={paymentStatus}
            />

            <InvoiceCard
              invoice={order.invoice}
              totalKopecks={metrics.totalKopecks}
              processedCount={metrics.matchedCount}
              pendingCount={metrics.pendingCount}
            />

            <PayerDetailsCard payer={order.payer} />
          </aside>
        </div>
      </main>

      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>Демонстрационный прототип кабинета покупателя · Заявка №{order.number}</span>
          <span>Все реквизиты и счёт {order.invoice.number} вымышленные и не предназначены для оплаты</span>
        </div>
      </footer>
    </div>
  );
}
