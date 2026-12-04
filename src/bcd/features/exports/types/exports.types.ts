
export type ExportFormat = "csv" | "excel";

export type ExportStatus =
  | "ready"
  | "processing"
  | "expired";

export interface ExportRecord {
  id: number;
  name: string;
  details: string;
  rows: number;
  createdBy: string;
  status: ExportStatus;
  expiration?: string;
  format: string;
}
