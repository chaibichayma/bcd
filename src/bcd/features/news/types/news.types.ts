
export type NewsCategory = "news" | "resource";

export type NewsStatus = "published" | "scheduled" | "draft";

export type NewsLanguage = "FR + EN" | "FR seul" | "EN seul";

export interface NewsItem {
  id: number;
  title: string;
  category: NewsCategory;
  categoryLabel: string;
  author: string;
  resourceType?: string;
  languages: NewsLanguage;
  status: NewsStatus;
  statusLabel: string;
  publicationDate?: string;
  publicationSort?: number;
}
