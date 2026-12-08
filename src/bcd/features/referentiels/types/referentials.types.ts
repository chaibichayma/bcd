
export interface ReferentialTab {
  label: string;
  value: string;
  count: number;
}

export interface ReferentialItem {
  id: number;
  label: string;
  english: string;
  usages: number;
  active: boolean;
}

export type ReferentialTabValue =
  | "countries"
  | "sectors"
  | "structure-types"
  | "sizes"
  | "languages"
  | "expertise"
  | "objectives"
  | "opportunities"
  | "resources"
  | "event-types"
  | "event-objectives"
  | "contact-subjects"
  | "refusal-reasons";
