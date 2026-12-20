'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  Clock,
  Search,
  Truck,
  X,
} from 'lucide-react';
import type { OrderItem } from '@/types/order';
import { formatRubFromKopecks, pluralizePositions } from '@/lib/format';
import { ItemStatusBadge } from '@/components/StatusBadge';

type FilterTab = 'all' | 'matched' | 'pending';

interface OrderItemsSectionProps {
  items: OrderItem[];
  totalKopecks: number;
  processedCount: number;
  totalCount: number;
}

export function OrderItemsSection({
  items,
  totalKopecks,
  processedCount,
  totalCount,
}: OrderItemsSectionProps) {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');

  const pendingCount = totalCount - processedCount;

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter === 'matched' && item.status !== 'matched') return false;
      if (filter === 'pending' && item.status !== 'pending') return false;
      if (!q) return true;
      return (
        item.clientName.toLowerCase().includes(q) ||
        (item.supplierName?.toLowerCase().includes(q) ?? false) ||
        (item.supplierSku?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [items, filter, query]);

  const shippingGroups = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of items) {
      const key = item.shippingEta ?? 'Срок уточняется после подбора';
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return Array.from(map.entries());
  }, [items]);

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'Все позиции', count: totalCount },
    { id: 'matched', label: 'Подобраны', count: processedCount },
    { id: 'pending', label: 'Ожидают подбора', count: pendingCount },
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-card overflow-hidden">
      {/* Header & Controls */}
      <div className="border-b border-slate-200 p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-base font-bold tracking-tight text-slate-900">
              Товарные позиции заявки
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Каждая строка связывает исходный запрос из вашей заявки с подобранным товаром поставщика
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по названию или артикулу…"
              aria-label="Поиск по товарным позициям"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-xs text-slate-900 placeholder:text-slate-400 transition focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/5"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Очистить поиск"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Фильтр позиций">
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Shipping summary pills */}
          <div className="flex flex-wrap gap-2 text-[11px] text-slate-600">
            {shippingGroups.map(([eta, count]) => (
              <span
                key={eta}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1"
              >
                <Truck className="h-3 w-3 shrink-0 text-slate-400" />
                <span className="truncate max-w-[200px]">{eta}:</span>
                <strong className="font-semibold text-slate-800">{count}</strong>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Empty search state */}
      {filteredItems.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-sm font-medium text-slate-700">Позиции не найдены</p>
          <p className="mt-1 text-xs text-slate-500">
            Попробуйте изменить запрос или сбросить фильтр.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
            className="mt-3 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Показать все позиции
          </button>
        </div>
      ) : (
        <>
          {/* Desktop Table (xl+ where there is enough width alongside the sidebar) */}
          <div className="hidden xl:block overflow-x-auto">
            <table className="w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="w-11 py-3 pl-5 pr-2">№</th>
                  <th className="py-3 px-3">Запрос клиента → Товар поставщика</th>
                  <th className="w-20 py-3 px-2 text-right">Кол-во</th>
                  <th className="w-28 py-3 px-2 text-right">Цена за ед.</th>
                  <th className="w-28 py-3 px-2 text-right">Сумма</th>
                  <th className="w-36 py-3 pl-2 pr-5">Срок отгрузки</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map((item) => {
                  const isMatched = item.status === 'matched';
                  return (
                    <tr
                      key={item.id}
                      className={`align-top transition-colors ${
                        isMatched
                          ? 'hover:bg-slate-50/70'
                          : 'bg-amber-50/45 hover:bg-amber-50/70'
                      }`}
                    >
                      <td className="py-4 pl-5 pr-2 text-xs font-semibold text-slate-400 tabular-nums">
                        {item.id}
                      </td>
                      <td className="py-4 px-3 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                            В вашей заявке
                          </span>
                          <ItemStatusBadge matched={isMatched} />
                        </div>

                        <div className="mt-1 text-sm font-medium leading-snug text-slate-900 break-words">
                          {item.clientName}
                        </div>

                        {isMatched && item.supplierName ? (
                          <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-slate-200/80 bg-slate-50/80 px-3 py-2">
                            <ArrowDownRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                <span className="text-[11px] font-medium text-emerald-700">
                                  Подобрано поставщиком
                                </span>
                                {item.supplierSku && (
                                  <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600">
                                    {item.supplierSku}
                                  </span>
                                )}
                              </div>
                              <div className="mt-0.5 text-xs leading-snug text-slate-700 break-words">
                                {item.supplierName}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-amber-200 bg-white/90 px-3 py-2.5">
                            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                            <div className="min-w-0 flex-1 text-xs leading-relaxed text-amber-900 break-words">
                              <span className="font-semibold">Позиция ещё не подобрана.</span>{' '}
                              Менеджер уточняет наличие и цену у поставщиков. Это не бесплатный товар и не ошибка.
                            </div>
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-2 text-right text-sm font-medium text-slate-800 whitespace-nowrap tabular-nums">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="py-4 px-2 text-right whitespace-nowrap tabular-nums">
                        {isMatched && item.unitPriceKopecks !== null ? (
                          <span className="text-sm text-slate-700">
                            {formatRubFromKopecks(item.unitPriceKopecks)}
                          </span>
                        ) : (
                          <span className="text-xs font-medium text-amber-800">
                            Уточняется
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-2 text-right whitespace-nowrap tabular-nums">
                        {isMatched && item.lineTotalKopecks !== null ? (
                          <span className="text-sm font-semibold text-slate-900">
                            {formatRubFromKopecks(item.lineTotalKopecks)}
                          </span>
                        ) : (
                          <span className="text-xs font-medium text-amber-800">
                            Не включено
                          </span>
                        )}
                      </td>
                      <td className="py-4 pl-2 pr-5 text-xs text-slate-600">
                        {isMatched && item.shippingEta ? (
                          <div className="flex items-start gap-1.5 leading-snug">
                            <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                            <span className="break-words">{item.shippingEta}</span>
                          </div>
                        ) : (
                          <span className="text-amber-800 font-medium leading-snug">
                            После подбора
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile / Tablet / Compact Laptop Cards */}
          <div className="divide-y divide-slate-100 xl:hidden">
            {filteredItems.map((item) => {
              const isMatched = item.status === 'matched';
              return (
                <article
                  key={item.id}
                  className={`p-4 sm:p-5 ${isMatched ? 'bg-white' : 'bg-amber-50/45'}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-400 tabular-nums">
                      Позиция №{item.id}
                    </span>
                    <ItemStatusBadge matched={isMatched} />
                  </div>

                  <div className="mt-2.5">
                    <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                      В вашей заявке
                    </div>
                    <h3 className="mt-0.5 text-sm font-semibold leading-snug text-slate-900 break-words">
                      {item.clientName}
                    </h3>
                  </div>

                  {isMatched && item.supplierName ? (
                    <div className="mt-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                          <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
                          Подобрано поставщиком
                        </span>
                        {item.supplierSku && (
                          <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600">
                            {item.supplierSku}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-snug text-slate-700 break-words">
                        {item.supplierName}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-amber-200 bg-white/90 p-3 text-xs leading-relaxed text-amber-900">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <span className="min-w-0 flex-1 break-words">
                        <strong className="font-semibold">Ожидает подбора.</strong> Цена и срок уточняются у поставщиков. Это не бесплатный товар и не ошибка.
                      </span>
                    </div>
                  )}

                  <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-50/70 p-3 text-xs">
                    <div>
                      <div className="text-[10px] uppercase tracking-wide text-slate-400">
                        Кол-во
                      </div>
                      <div className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                        {item.quantity} {item.unit}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wide text-slate-400">
                        Цена за ед.
                      </div>
                      <div className="mt-0.5 font-medium text-slate-800 tabular-nums">
                        {isMatched && item.unitPriceKopecks !== null
                          ? formatRubFromKopecks(item.unitPriceKopecks)
                          : 'Уточняется'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] uppercase tracking-wide text-slate-400">
                        Сумма
                      </div>
                      <div className="mt-0.5 font-bold text-slate-900 tabular-nums">
                        {isMatched && item.lineTotalKopecks !== null
                          ? formatRubFromKopecks(item.lineTotalKopecks)
                          : 'Не включено'}
                      </div>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-600">
                    <Truck className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>
                      {isMatched && item.shippingEta
                        ? item.shippingEta
                        : 'Срок отгрузки будет указан после подбора'}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {/* Footer Total Row */}
      <div className="flex flex-col gap-2 border-t border-slate-200 bg-slate-50/90 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="text-xs text-slate-600">
          Оценено <strong className="font-semibold text-slate-900">{processedCount} из {totalCount}</strong> {pluralizePositions(totalCount)}.
          {pendingCount > 0 && (
            <span> Итог обновится после подбора оставшейся позиции.</span>
          )}
        </div>
        <div className="text-left sm:text-right">
          <div className="text-[11px] font-medium text-slate-500">
            Промежуточный итог по оценённым
          </div>
          <div className="text-lg font-bold tracking-tight text-slate-900 tabular-nums">
            {formatRubFromKopecks(totalKopecks)}
          </div>
        </div>
      </div>
    </section>
  );
}
