import React from 'react';
import { Download, ExternalLink, FileText, Info } from 'lucide-react';
import type { InvoiceInfo } from '@/types/order';
import { formatRubFromKopecks } from '@/lib/format';
import { withBasePath } from '@/lib/basePath';

interface InvoiceCardProps {
  invoice: InvoiceInfo;
  totalKopecks: number;
  processedCount: number;
  pendingCount: number;
}

export function InvoiceCard({
  invoice,
  totalKopecks,
  processedCount,
  pendingCount,
}: InvoiceCardProps) {
  const fileHref = withBasePath(invoice.url);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
          <FileText className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-slate-900">
            Счёт {invoice.number}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            PDF · {processedCount} подобранных позиций · {formatRubFromKopecks(totalKopecks)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <a
          href={fileHref}
          download={invoice.filename}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800"
        >
          <Download className="h-4 w-4" />
          Скачать счёт PDF
        </a>
        <a
          href={fileHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Открыть
        </a>
      </div>

      <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
        <span>
          {invoice.note}
          {pendingCount > 0 && (
            <> В документ включены только {processedCount} подобранных позиций; позиция в ожидании подбора будет учтена в обновлённом счёте.</>
          )}
        </span>
      </div>
    </section>
  );
}
