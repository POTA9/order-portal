'use client';

import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Download,
  Info,
} from 'lucide-react';
import type { StatusStageMeta } from '@/types/order';
import { withBasePath } from '@/lib/basePath';

interface ActionBannerProps {
  stage: StatusStageMeta;
  invoiceFilename: string;
  invoiceUrl: string;
  confirmedDemo: boolean;
  onConfirmDemo: () => void;
}

export function ActionBanner({
  stage,
  invoiceFilename,
  invoiceUrl,
  confirmedDemo,
  onConfirmDemo,
}: ActionBannerProps) {
  const needsAction = stage.requiresBuyerAction && !(stage.id === 'awaiting_confirmation' && confirmedDemo);

  return (
    <div
      className={`rounded-2xl border p-5 shadow-card transition-colors sm:p-6 ${
        needsAction
          ? 'border-amber-200 bg-amber-50/70'
          : stage.id === 'shipped'
          ? 'border-emerald-200 bg-emerald-50/70'
          : 'border-blue-100 bg-blue-50/60'
      }`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
              needsAction
                ? 'bg-amber-100 text-amber-800'
                : stage.id === 'shipped'
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-blue-100 text-blue-700'
            }`}
          >
            {needsAction ? (
              <AlertCircle className="h-5 w-5" />
            ) : stage.id === 'shipped' ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <Info className="h-5 w-5" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-slate-900">
                {needsAction
                  ? stage.buyerActionTitle
                  : stage.id === 'awaiting_confirmation' && confirmedDemo
                  ? 'Состав заявки подтверждён (демо)'
                  : 'От вас сейчас ничего не требуется'}
              </h3>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              {stage.summary}
            </p>
            <p className="mt-2 flex items-start gap-1.5 text-xs text-slate-600">
              <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span>
                <strong className="font-medium text-slate-800">Что дальше:</strong>{' '}
                {stage.nextStep}
              </span>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-stretch">
          {stage.id === 'awaiting_confirmation' && !confirmedDemo && (
            <button
              type="button"
              onClick={onConfirmDemo}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-amber-700"
            >
              <CheckCircle2 className="h-4 w-4" />
              Согласовать заявку
            </button>
          )}
          {stage.id === 'invoice_issued' && (
            <a
              href={withBasePath(invoiceUrl)}
              download={invoiceFilename}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              <Download className="h-4 w-4" />
              Скачать счёт PDF
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
