
import type { DuplicateTab } from "../types/duplicates.types";
import { duplicateCounts } from "./duplicates.data";

export const duplicatesTabs: {
  label: string;
  value: DuplicateTab;
}[] = [
  {
    label: `Structures ${duplicateCounts.structures}`,
    value: "structures",
  },
  {
    label: `Comptes ${duplicateCounts.accounts}`,
    value: "accounts",
  },
];
