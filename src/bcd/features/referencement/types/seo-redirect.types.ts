
export interface SeoRedirect {
  id: string;
  oldUrl: string;
  newUrl: string;
  origin: "Automatique" | "Manuelle";
  visits: number;
}
