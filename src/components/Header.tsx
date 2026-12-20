import React from 'react';
import { Building2, ShieldAlert } from 'lucide-react';

interface HeaderProps {
  orderNumber: string;
}

export function Header({ orderNumber }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
            <Building2 className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold tracking-tight text-slate-900">
              Кабинет покупателя
            </div>
            <div className="truncate text-xs text-slate-500">
              Отслеживание заявки №{orderNumber}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800 sm:text-xs">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Учебные данные · Не для оплаты</span>
            <span className="sm:hidden">Учебные данные</span>
          </span>
        </div>
      </div>
    </header>
  );
}
