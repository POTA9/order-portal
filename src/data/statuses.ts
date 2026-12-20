import type { PaymentStatus, PaymentStatusMeta, StatusStageMeta } from '@/types/order';

export const PROCESSING_STAGES: StatusStageMeta[] = [
  {
    id: 'received',
    step: 1,
    label: 'Заявка принята',
    shortLabel: 'Принята',
    summary:
      'Заявка зарегистрирована в системе и передана менеджеру. Скоро начнётся подбор товаров у поставщиков.',
    nextStep:
      'Менеджер проверит номенклатуру, подберёт аналоги и уточнит актуальные цены и сроки отгрузки.',
    requiresBuyerAction: false,
    defaultPaymentStatus: 'unpaid',
    tone: 'slate',
  },
  {
    id: 'in_progress',
    step: 2,
    label: 'Идёт подбор товаров',
    shortLabel: 'Подбор товаров',
    summary:
      'Подобраны 9 из 10 позиций. По одной позиции (Тройник DN160/110 45°) менеджер уточняет наличие и цену у поставщиков.',
    nextStep:
      'После подбора оставшейся позиции мы обновим итоговую сумму и отправим заявку вам на согласование.',
    requiresBuyerAction: false,
    defaultPaymentStatus: 'unpaid',
    tone: 'blue',
  },
  {
    id: 'awaiting_confirmation',
    step: 3,
    label: 'Готово к согласованию',
    shortLabel: 'Согласование',
    summary:
      'Предложение сформировано и готово к проверке. Пожалуйста, сверьте подобранные товары, количество и сроки отгрузки.',
    nextStep:
      'Подтвердите состав заявки — после этого мы зафиксируем условия и выставим финальный счёт на оплату.',
    requiresBuyerAction: true,
    buyerActionTitle: 'Требуется ваше подтверждение',
    buyerActionDescription:
      'Проверьте подобранные позиции и подтвердите, что вас устраивают аналоги и сроки поставки. (В демо-прототипе действие симулируется локально.)',
    defaultPaymentStatus: 'unpaid',
    tone: 'amber',
  },
  {
    id: 'invoice_issued',
    step: 4,
    label: 'Счёт выставлен',
    shortLabel: 'Счёт выставлен',
    summary:
      'Состав заявки согласован, счёт на оплату готов к скачиванию. Отгрузка товаров начнётся после подтверждения оплаты.',
    nextStep:
      'Скачайте PDF-счёт, передайте в бухгалтерию и оплатите. После поступления средств заказ уйдёт в комплектацию.',
    requiresBuyerAction: true,
    buyerActionTitle: 'Ожидается оплата по счёту',
    buyerActionDescription:
      'Скачайте актуальный счёт DEMO-853933. Обратите внимание: это учебный документ, переводить деньги по нему не нужно.',
    defaultPaymentStatus: 'awaiting_payment',
    tone: 'indigo',
  },
  {
    id: 'shipped',
    step: 5,
    label: 'В отгрузке',
    shortLabel: 'В отгрузке',
    summary:
      'Оплата подтверждена, заказ комплектуется и передаётся в доставку в соответствии со сроками отгрузки по позициям.',
    nextStep:
      'Ожидайте уведомление о передаче груза перевозчику и трек-номер. Сроки зависят от конкретных товарных позиций.',
    requiresBuyerAction: false,
    defaultPaymentStatus: 'paid',
    tone: 'emerald',
  },
];

export const PAYMENT_STATUS_META: Record<PaymentStatus, PaymentStatusMeta> = {
  unpaid: {
    id: 'unpaid',
    label: 'Не оплачено',
    description: 'Оплата ещё не проводилась. Текущий счёт носит предварительный и учебный характер.',
    tone: 'neutral',
  },
  awaiting_payment: {
    id: 'awaiting_payment',
    label: 'Ожидает оплаты',
    description: 'Счёт выставлен и передан на оплату. После зачисления статус изменится автоматически.',
    tone: 'amber',
  },
  paid: {
    id: 'paid',
    label: 'Оплачено',
    description: 'Средства поступили. Заказ передан на склад для комплектации и отгрузки.',
    tone: 'emerald',
  },
};

export const PAYMENT_STATUS_LIST: PaymentStatusMeta[] = [
  PAYMENT_STATUS_META.unpaid,
  PAYMENT_STATUS_META.awaiting_payment,
  PAYMENT_STATUS_META.paid,
];
