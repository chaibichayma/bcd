
export type ImportAccountType =
  | "structures"
  | "persons";

export type ActivationEmail =
  | "each"
  | "none";

export type ImportRowStatus =
  | "ready"
  | "duplicate"
  | "error";

export type ImportStep = 1 | 2 | 3;

export interface ImportRow {
  id: number;
  line: number;
  name: string;
  email: string;
  country: string;
  status: ImportRowStatus;
  message?: string;
}

export interface ImportSummary {
  read: number;
  ready: number;
  duplicates: number;
  errors: number;
}

export interface ImportOptions {
  accountType: ImportAccountType;
  activationEmail: ActivationEmail;
}
