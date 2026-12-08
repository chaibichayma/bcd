
export interface EmailPreviewData {
  logoSrc: string;
  title: string;
  greeting: string;
  description: string;
  location?: string;
  buttonLabel: string;
  footerText: string;
}

export interface EmailPreviewSectionProps {
  data: EmailPreviewData;
  onButtonClick?: () => void;
}
