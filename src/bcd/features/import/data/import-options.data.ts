import type { SelectOption } from "@/components/common/select-field";

export const accountTypeOptions: SelectOption[] = [
  {
    label: "Structures avec leur administrateur",
    value: "structures",
  },
  {
    label: "Structures seules",
    value: "structures-only",
  },
  {
    label: "Comptes de personnes",
    value: "persons",
  },
];

export const activationEmailOptions: SelectOption[] = [
  {
    label: "Envoyer à chaque compte créé",
    value: "each",
  },
  {
    label: "Ne pas envoyer d'email",
    value: "none",
  },
];