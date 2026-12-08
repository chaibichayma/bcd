export type SeoLanguage = "fr" | "en";

export interface SeoFields {
  title: string;
  description: string;
}

export interface EventSeoData {
  fr: SeoFields;
  en: SeoFields;
}

export interface EventSeoSectionProps {
  seo: EventSeoData;
  slug: string;
  onSeoChange: (
    language: SeoLanguage,
    field: keyof SeoFields,
    value: string
  ) => void;
  onSlugChange: (value: string) => void;
  breadcrumb?: string;
}

export const SEO_LIMITS = {
  title: 60,
  description: 160,
};