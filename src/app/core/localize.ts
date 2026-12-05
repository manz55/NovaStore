import { LocalizedProduct, Product } from './product';
import translations from './translations.es.json';

interface Translation {
  title: string;
  description: string;
}

const dictionary: Partial<Record<string, Translation>> = translations;

export function localize(product: Product): LocalizedProduct {
  const translation = dictionary[String(product.id)];
  return {
    ...product,
    title: translation?.title ?? product.title,
    description: translation?.description ?? product.description,
    originalTitle: product.title,
    translated: !!translation,
  };
}

export function normalize(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es').trim();
}
