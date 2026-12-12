import type { LucideIcon } from "lucide-react";

export interface SettingsMenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface PlatformIdentity {
  platformName: string;
  shortName: string;
  owner: string;
  contactEmail: string;
  logo: string;
  savedAt: string;
}

export interface NavigationItem {
  id: string;
  title: string;
  links: string[];
}

export interface NavigationSettings {
  items: NavigationItem[];
  savedAt: string;
}

export type PartnerType = "Partenaire" | "Sponsor";

export interface Partner {
  id: string;
  name: string;
  type: PartnerType;
  logo: string;
  website: string;
}

export interface PartnersSettings {
  showPartners: boolean;
  showSponsors: boolean;
  items: Partner[];
  savedAt: string;
}

export interface CookieSettings {
  analyticsEnabled: boolean;
  consentDuration: string;
  inactiveAccountRetention: string;
  journalRetention: string;
  deletedMessageRetention: string;
  savedAt: string;
}

export interface SettingsSectionProps {
  onSave?: () => void;
}

export interface DefaultEventSettings {
  unansweredRequestReminder: string;
  requestDeadline: string;
  pendingRequestsLimit: string;
  defaultTimezone: string;
  appointmentDuration: string;
  appointmentBreak: string;
  dayBeforeReminder: string;
  appointmentReminder: string;
  savedAt: string;
}

export interface VideoConferenceSettings {
  maxSimultaneousRooms: string;
  roomOpening: string;
  supportedBrowsers: string;
  serviceKey: string;
  savedAt: string;
}

export interface MessagingSettings {
  dailyNewContactsLimit: string;
  savedAt: string;
}

export interface SenderAddressesSettings {
  senderEmail: string;
  replyAddress: string;
  alertCopy: string;
  savedAt: string;
}

export interface AdminAlertsSettings {
  emailAlertsEnabled: boolean;
  dailySummaryEnabled: boolean;
  savedAt: string;
}