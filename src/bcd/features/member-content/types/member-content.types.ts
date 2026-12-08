
export type ContentCategory =
  | "product"
  | "service"
  | "structure"
  | "expert"
  | "opportunity"
  | "event";

export type RequestType =
  | "new"
  | "modification"
  | "republication";

export type MemberContentTab =
  | "all"
  | "structure"
  | "expert"
  | "products-services"
  | "opportunity"
  | "event";

export interface MemberContent {
  id: number;
  title: string;
  category: ContentCategory;
  categoryLabel: string;
  author: string;
  requestType: RequestType;
  requestLabel: string;
  requestDescription?: string;
  received: string;
}
