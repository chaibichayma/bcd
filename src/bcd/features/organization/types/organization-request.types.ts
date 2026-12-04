
export type OrganizationRequestStatus =
  | "pending"
  | "converted"
  | "closed";

export type OrganizationRequestFilter =
  | "pending"
  | "converted"
  | "closed"
  | "all";

export type OrganizationRequestIcon =
  | "landmark"
  | "network"
  | "waves";

export interface OrganizationRequest {
  id: number;
  title: string;
  organization: string;
  email?: string;
  phone?: string;
  requester: string;
  objective: string;
  format: string;
  desiredDates: string;
  expectedVolume: string;
  receivedAt: string;
  status: OrganizationRequestStatus;
  icon: OrganizationRequestIcon;
}
