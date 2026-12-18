import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { LOCALES, type Locale } from './content';

/**
 * Comprueba, en tiempo de compilacion, si un archivo existe en /public.
 *
 * Los botones de descarga se muestran solo si el archivo esta: publicar un
 * enlace que devuelve 404 en un CV es peor que no ofrecerlo. En cuanto se deje
 * el archivo en su sitio, el boton vuelve solo, sin cambiar nada de codigo.
 *
 * Se ejecuta unicamente en el servidor (frontmatter de Astro), nunca en el
 * navegador, por lo que `node:fs` aqui es seguro.
 */
export function fileIsAvailable(file: string): boolean {
  return Boolean(file) && existsSync(join(process.cwd(), 'public', file));
}

/** Alias historico, usado por los componentes anteriores. */
export const cvIsAvailable = fileIsAvailable;

/** Une un path con el `base` configurado (necesario para GitHub Pages en subcarpeta). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

/** Paginas del sitio, relativas a la raiz de cada idioma. */
export type PageId = 'home' | 'ppp';

const PAGE_PATHS: Record<PageId, string> = {
  home: '',
  ppp: 'ppp/',
};

/** URL de una pagina en un idioma: /es/, /en/ppp/, /fr/... */
export function localePath(lang: Locale, page: PageId = 'home'): string {
  return withBase(`${lang}/${PAGE_PATHS[page]}`);
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Codigo hreflang completo para las alternates del <head>. */
export const HREFLANG: Record<Locale, string> = {
  es: 'es',
  en: 'en',
  fr: 'fr',
};
