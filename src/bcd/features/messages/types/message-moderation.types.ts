export interface MessageModerationPageData {
  title: string;
  description: string;
  alertTitle: string;
  alertDescription: string;
}



export interface ConversationSearchData {
  firstParticipant: string;
  secondParticipant: string;
  reason: string;
  complaintReference: string;
}


export interface MessageModerationPageData {
  title: string;
  description: string;
  alertTitle: string;
  alertDescription: string;
}

export interface ConversationMessage {
  id: string | number;
  sender: string;
  content: string;
  date: string;
  variant: "received" | "sent";
  canDelete?: boolean;
}

export interface ConversationSearchData {
  firstParticipant: string;
  secondParticipant: string;
  reason: string;
  complaintReference: string;
}

export interface MessageContextData {
  exchangeStart: string;
  messageCount: number;
  firstParticipant: string;
  firstParticipantStatus: "active" | "suspended" | "verified" | "unverified";
  firstParticipantStatusLabel?: string;
  secondParticipant: string;
  secondParticipantStatus: "active" | "suspended" | "verified" | "unverified";
  secondParticipantStatusLabel?: string;
  context: string;
}
