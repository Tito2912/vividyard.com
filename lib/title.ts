import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

const TITLE_MAX = 70;

/** Retire un suffixe de marque déjà présent dans le titre (« … | Vividyard »). */
export function stripBrandSuffix(title: string): string {
  const suffix = new RegExp(`\\s*\\|\\s*${SITE.brandName}\\s*$`, 'i');
  return title.trim().replace(suffix, '').trim();
}

/**
 * Le gabarit du layout ajoutait « | Vividyard » à chaque titre (et le doublait quand le titre le contenait déjà).
 * On ajoute la marque une seule fois, et seulement si le <title> final reste dans la limite de 70 caractères.
 */
export function pageTitle(rawTitle: string): Metadata['title'] {
  const base = stripBrandSuffix(rawTitle);
  const withBrand = `${base} | ${SITE.brandName}`;
  return { absolute: withBrand.length <= TITLE_MAX ? withBrand : base };
}
