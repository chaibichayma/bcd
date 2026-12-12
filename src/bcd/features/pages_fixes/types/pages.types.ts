
export type FixedPageStatus = "published" | "draft";

export interface FixedPage {
  id: number;
  title: string;
  slug: string;
  locations: string[];
  status: FixedPageStatus;
  modifiedAt: string;
}
