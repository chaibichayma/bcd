
import type { Language } from "@/components/common/language-switcher";

export interface DiffusionGeneraleFormData {
  language: Language;
  countries: string;
  sector: string;
  accountType: string;
  recipient: string;
  subject: string;
  message: string;
  privateNotification: boolean;
  emailNotification: boolean;
}

export interface DiffusionGeneraleFormProps {
  onSendTest?: (data: DiffusionGeneraleFormData) => void;
  onSchedule?: (data: DiffusionGeneraleFormData) => void;
  onSend?: (data: DiffusionGeneraleFormData) => void;
  className?: string;
}
