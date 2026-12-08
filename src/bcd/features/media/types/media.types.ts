
export type MediaType = "image" | "pdf" | "logo" | "document";

export type MediaViewMode = "grid" | "list";

export interface MediaItem {
  id: number;
  name: string;
  type: MediaType;
  dimensions?: string;
  size?: string;
  category: string;
  image?: string;
  date: string;
}

export interface MediaFilters {
  search: string;
  type: string;
  category: string;
  date: string;
}
