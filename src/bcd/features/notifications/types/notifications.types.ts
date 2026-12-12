
export type NotificationCategory =
  | "accounts"
  | "events"
  | "contents";

export type NotificationIcon =
  | "account"
  | "event"
  | "structure"
  | "announcement"
  | "content"
  | "reminder";

export interface Notification {
  id: number;
  title: string;
  category: NotificationCategory;
  date: string;
  icon: NotificationIcon;
  isRead: boolean;
  target: string;
}
