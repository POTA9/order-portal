/**
 * Добавляет NEXT_PUBLIC_BASE_PATH к публичным путям (например, для GitHub Pages).
 * На Vercel и локально NEXT_PUBLIC_BASE_PATH пустой.
 */
export function withBasePath(path: string): string {
  const prefix = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${prefix}${normalized}`;
}
