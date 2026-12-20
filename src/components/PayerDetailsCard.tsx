import React from 'react';
import { Building2, Mail, MapPin } from 'lucide-react';
import type { Payer } from '@/types/order';

interface PayerDetailsCardProps {
  payer: Payer;
}

export function PayerDetailsCard({ payer }: PayerDetailsCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-slate-900">
          Покупатель и плательщик
        </h2>
        {payer.isFictional && (
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            Учебные реквизиты
          </span>
        )}
      </div>

      <div className="mt-3.5 flex items-start gap-2.5">
        <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
        <div className="min-w-0">
          <div className="text-sm font-semibold text-slate-900 break-words">
            {payer.name}
          </div>
          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-slate-600 tabular-nums">
            <span>ИНН {payer.inn}</span>
            <span>КПП {payer.kpp}</span>
          </div>
        </div>
      </div>

      <dl className="mt-3.5 space-y-2 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
          <dd className="break-words">{payer.address}</dd>
        </div>
        <div className="flex items-start gap-2">
          <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
          <dd className="break-all">
            <a
              href={`mailto:${payer.email}`}
              className="text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-slate-900"
            >
              {payer.email}
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
