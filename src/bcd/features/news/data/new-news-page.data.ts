
import type { BreadcrumbItem } from "@/features/events/types/breadcrumb.types";

export const newNewsPageData = {
  title: "Nouvelle actualité",
  description:
    "Créez et publiez une nouvelle actualité à destination des membres.",

  breadcrumbItems: [
    {
      label: "Actualités et ressources",
      href: "/bcd/news",
    },
    {
      label: "Nouvelle actualité",
    },
  ] satisfies BreadcrumbItem[],
};
