import { StatusType } from "@/components/common/status-badge";

export type RequestVisibility = "public" | "private" | "members";

export type RequestHistoryType =
  | "message"
  | "refused"
  | "approved";

export interface RequestProfileField {
  label: string;
  value: string;
  visibility: RequestVisibility;
}

export interface RequestCheck {
  id: number;
  title: string;
  description: string;
  checked: boolean;
}

export interface RequestHistory {
  id: number;
  title: string;
  date: string;
  author: string;
  type: RequestHistoryType;
}

export interface RequestDetails {
  id: number;
  name: string;
  legalName: string;
  requestType: string;
  requestedAt: string;
  requester: string;
  requesterRole: string;
  status: StatusType;
  category: string;
  country: string;

  profileFields: RequestProfileField[];

  message: string;
  email: string;
  phone: string;
  internalNote: string;

  checks: RequestCheck[];
  history: RequestHistory[];
}
