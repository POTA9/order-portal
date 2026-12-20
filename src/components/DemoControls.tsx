'use client';

import React from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { OrderProcessingStatus, PaymentStatus } from '@/types/order';
import { PAYMENT_STATUS_LIST, PROCESSING_STAGES } from '@/data/statuses';

interface DemoControlsProps {
  processingStatus: OrderProcessingStatus;
  paymentStatus: PaymentStatus;
  isDefaultState: boolean;
  onChangeProcessing: (status: OrderProcessingStatus) => void;
  onChangePayment: (status: PaymentStatus) => void;
  onReset: () => void;
}

export function DemoControls({
  processingStatus,
  paymentStatus,
  isDefaultState,
  onChangeProcessing,
  onChangePayment,
  onReset,
}: DemoControlsProps) {
  return (
    <section
      aria-label="Переключатель состояний для демонстрации"
      className="rounded-2xl border border-slate-200 bg-slate-900 p-4 text-white shadow-soft sm:px-5 sm:py-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky-300">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                Демо-режим для проверки
              </h2>
              {!isDefaultState && (
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/20"
                >
                  <RotateCcw className="h-3 w-3" />
                  Сбросить к исходным данным
                </button>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-300">
              Переключайте этапы обработки и статус оплаты независимо, чтобы оценить поведение интерфейса. Позиции и сумма счёта остаются из учебного файла <code className="rounded bg-white/10 px-1 py-0.5 text-[11px]">order.json</code>.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-3.5 grid gap-3 border-t border-white/10 pt-3.5 md:grid-cols-[1fr_auto]">
        <div>
          <div className="mb-1.5 text-[11px] font-medium text-slate-400">
            Этап обработки заявки
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PROCESSING_STAGES.map((stage) => {
              const active = stage.id === processingStatus;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => onChangeProcessing(stage.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-sky-400 text-slate-950 shadow-sm'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {stage.step}. {stage.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-1.5 text-[11px] font-medium text-slate-400">
            Статус оплаты (отдельно)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PAYMENT_STATUS_LIST.map((payment) => {
              const active = payment.id === paymentStatus;
              return (
                <button
                  key={payment.id}
                  type="button"
                  onClick={() => onChangePayment(payment.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-emerald-400 text-slate-950 shadow-sm'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {payment.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
