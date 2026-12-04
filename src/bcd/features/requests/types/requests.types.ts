export type RequestCategory = "verification" | "affiliation";

export type RequestStatus =
  | "pending"
  | "no_response"
  | "in_progress"
  | "contacted"
  | "decided";

export interface Request {
  id: number;
  accountId?: number;
  name: string;
  description: string;
  category: RequestCategory;
  receivedAt: string;
  waiting: string;
  status: RequestStatus;
  iconType: "person" | "structure";
  initials?: string;
}