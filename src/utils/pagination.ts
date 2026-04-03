export const getPagination = (page?: number, limit?: number): { page: number; limit: number; offset: number } => {
  const p = Math.max(page ?? 1, 1);
  const l = Math.min(Math.max(limit ?? 20, 1), 100);
  return { page: p, limit: l, offset: (p - 1) * l };
};
