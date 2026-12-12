
export type ActivityDomain =
  | "accounts"
  | "events"
  | "contents"
  | "messaging"
  | "settings";

export type ActivityStatus =
  | "substitution"
  | "message-access"
  | "normal";

export interface ActivityEntry {
  id: number;
  date: string;
  author: string;
  type: string;
  action: string;
  target: string;
  domain: ActivityDomain;
  status: ActivityStatus;
}

export interface ActivityFilters {
  author: string;
  domain: string;
  type: string;
  period: string;
}
