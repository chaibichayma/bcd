
export type EmailTemplateStatus = "translated" | "to_translate";

export interface EmailTemplate {
  id: string;
  category: string;
  title: string;
  trigger: string;
  lastModified: string;
  status: EmailTemplateStatus;
  subject: string;
  message: string;
  buttonLabel: string;
  previewTitle: string;
  previewGreeting: string;
  previewDescription: string;
  previewSecondaryText?: string;
  automaticFields: string[];
}
