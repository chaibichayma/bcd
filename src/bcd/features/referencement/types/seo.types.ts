
export type SeoTab = "models" | "redirects" | "sitemap";

export interface SeoModel {
  id: string;
  type: string;
  titleTemplate: string;
  urlTemplate: string;
  indexed: boolean;
}

export interface SeoModelFormData {
  titleTemplate: string;
  urlTemplate: string;
  indexed: boolean;
}
