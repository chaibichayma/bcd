
export interface EmailPreviewData {
  logoSrc: string;
  title: string;
  description: string;
  buttonLabel: string;
}

export interface EmailPreviewSectionProps {
  data: EmailPreviewData;
  onButtonClick?: () => void;
}
