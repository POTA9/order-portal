import React from 'react';
import { Check } from 'lucide-react';
import type { OrderProcessingStatus } from '@/types/order';
import { PROCESSING_STAGES } from '@/data/statuses';

interface OrderTimelineProps {
  currentStatus: OrderProcessingStatus;
}

export function OrderTimeline({ currentStatus }: OrderTimelineProps) {
  const currentIndex = PROCESSING_STAGES.findIndex((s) => s.id === currentStatus);
  const progressPercent = Math.round(((currentIndex + 1) / PROCESSING_STAGES.length) * 100);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Прогресс обработки заявки
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Этап {currentIndex + 1} из {PROCESSING_STAGES.length} · Оплата отслеживается отдельно
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
          {progressPercent}%
        </span>
      </div>

      {/* Desktop horizontal stepper */}
      <ol className="hidden md:grid md:grid-cols-5 md:gap-3">
        {PROCESSING_STAGES.map((stage, idx) => {
          const isCompleted = idx < currentIndex;
          const isCurrent = idx === currentIndex;
          const isPending = idx > currentIndex;

          return (
            <li key={stage.id} className="relative flex flex-col">
              {idx < PROCESSING_STAGES.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`absolute left-7 right-[-0.75rem] top-3.5 h-0.5 ${
                    idx < currentIndex ? 'bg-slate-900' : 'bg-slate-200'
                  }`}
                />
              )}

              <div className="relative z-10 flex items-center gap-2">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
                    isCompleted
                      ? 'bg-slate-900 text-white'
                      : isCurrent
                      ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                      : 'border border-slate-300 bg-white text-slate-400'
                  }`}
                >
                  {isCompleted ? <Check className="h-3.5 w-3.5" /> : stage.step}
                </span>
              </div>

              <div className="mt-2.5 pr-2">
                <div
                  className={`text-xs font-semibold leading-snug ${
                    isPending ? 'text-slate-400' : isCurrent ? 'text-blue-700' : 'text-slate-900'
                  }`}
                >
                  {stage.label}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {isCompleted
                    ? 'Пройден'
                    : isCurrent
                    ? stage.requiresBuyerAction
                      ? 'Нужно действие'
                      : 'Текущий этап'
                    : 'Далее'}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Mobile vertical stepper */}
      <ol className="space-y-3 md:hidden">
        {PROCESSING_STAGES.map((stage, idx) => {
          const isCompleted = idx < currentIndex;
          const isCurrent = idx === currentIndex;
          const isPending = idx > currentIndex;

          return (
            <li key={stage.id} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    isCompleted
                      ? 'bg-slate-900 text-white'
                      : isCurrent
                      ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                      : 'border border-slate-300 bg-white text-slate-400'
                  }`}
                >
                  {isCompleted ? <Check className="h-3 w-3" /> : stage.step}
                </span>
                {idx < PROCESSING_STAGES.length - 1 && (
                  <span
                    className={`mt-1 h-4 w-0.5 ${
                      idx < currentIndex ? 'bg-slate-900' : 'bg-slate-200'
                    }`}
                  />
                )}
              </div>
              <div className="pt-0.5">
                <div
                  className={`text-xs font-semibold ${
                    isPending ? 'text-slate-400' : isCurrent ? 'text-blue-700' : 'text-slate-900'
                  }`}
                >
                  {stage.label}
                </div>
                <div className="text-[11px] text-slate-500">
                  {isCompleted
                    ? 'Этап пройден'
                    : isCurrent
                    ? stage.requiresBuyerAction
                      ? 'Требуется ваше действие'
                      : 'Текущий этап'
                    : 'Ожидает очереди'}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
