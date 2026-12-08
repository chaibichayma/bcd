import type { EmailTemplateBreadcrumbItem } from "../types/email-template-breadcrumb.types";

export function getEmailTemplateBreadcrumbs(
  templateTitle: string
): EmailTemplateBreadcrumbItem[] {
  return [
    {
      label: "Modèles d’emails",
      href: "/bcd/settings/email-templates",
    },
    {
      label: templateTitle,
    },
  ];
}