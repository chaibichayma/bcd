export type ContactMessageTab = "pending" | "answered" | "archived";

export type ContactMessageStatus =
  | "new"
  | "assigned"
  | "answered"
  | "archived";

export interface ContactMessageHistory {
  id: number;
  title: string;
  description: string;
}

export interface ContactMessage {
  id: number;
  initials: string;
  sender: string;
  email: string;
  subject: string;
  excerpt: string;
  content: string;
  initialReply: string;
  assignedTo: string;
  status: ContactMessageStatus;
  receivedAt: string;
  receivedLabel: string;
  category: string;
  history: ContactMessageHistory[];
}