export type DashboardPeriod =
  | "day"
  | "week"
  | "month"
  | "year"
  | "custom";

export interface DashboardStat {
  title: string;
  value: string;
  trend?: {
    value: string;
    label?: string;
    type: "positive" | "negative" | "neutral";
  };
}

export interface PendingAction {
  title: string;
  count: number;
  description: string;
  icon: string;
  href: string;
}

export interface ChartData {
  month: string;
  accounts?: number;
  emails?: number;
  accepted?: number;
  requests?: number;
}

export type ChartSeriesKey =
  | "accounts"
  | "emails"
  | "accepted"
  | "requests";

export interface VerificationData {
  name: string;
  value: number;
}

export interface NetworkingDataItem {
  name: string;
  value: number;
}

export interface TrafficSource {
  name: string;
  value: number;
}

export interface DeviceData {
  name: string;
  percentage: number;
}

export interface TopPage {
  id: number;
  page: string;
  views: number;
  exits: number;
}

export type VigilanceType = "danger" | "warning" | "info";

export interface VigilanceItem {
  id: string;
  type: VigilanceType;
  title: string;
  description: string;
  action: string;
  href: string;
}