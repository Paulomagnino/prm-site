/** Link interno que respeita o `base` do site (ex.: prévia em /previa-prm/). */
export const link = (path: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
};
