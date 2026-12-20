/**
 * Форматирует сумму в копейках в читаемую строку в рублях (например: 131 786,00 ₽).
 */
export function formatRubFromKopecks(kopecks: number): string {
  const rubles = kopecks / 100;
  return `${new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(rubles)} ₽`;
}

/**
 * Склоняет слово «позиция» в зависимости от числа.
 */
export function pluralizePositions(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return 'позиция';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'позиции';
  return 'позиций';
}

/**
 * Возвращает корректную форму глагола «подобрана / подобраны / подобрано».
 */
export function pluralizeMatched(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return 'подобрана';
  return 'подобраны';
}
