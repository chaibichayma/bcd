
export type AdministratorStatus = "active" | "suspended";

export interface Administrator {
  id: number;
  name: string;
  email: string;
  role: string;
  lastConnection: string;
  status: AdministratorStatus;
}
