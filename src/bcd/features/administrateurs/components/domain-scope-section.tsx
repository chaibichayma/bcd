
import { Info, Layers, Key } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import {
  CategoryGrid,
  type CategoryItem,
} from "@/components/common/category-grid";

const domainCategories: CategoryItem[] = [
  {
    id: 1,
    title: "Comptes et vérification",
    description:
      "Comptes, vérification, affiliations, structures à surveiller, doublons, import et export",
    icon: <Layers size={19} />,
  },
  {
    id: 2,
    title: "Événements",
    description:
      "Demandes d’organisation, configuration, inscriptions, arbitrage, cockpit, messages groupés",
    icon: <Layers size={19} />,
  },
  {
    id: 3,
    title: "Contenus",
    description:
      "Contenus des membres, actualités, ressources, carrousel, pages fixes, médias",
    icon: <Layers size={19} />,
  },
  {
    id: 4,
    title: "Messagerie et contact",
    description:
      "Modération des messages, messages du formulaire de contact, diffusion générale",
    icon: <Layers size={19} />,
  },
  {
    id: 5,
    title: "Paramètres",
    description:
      "Référentiels, modèles d'emails, référencement, réglages",
    icon: <Layers size={19} />,
  },
  {
    id: 6,
    title: "Statistiques",
    description:
      "Indicateurs du tableau de bord, audience du site, statistiques des événements",
    icon: <Layers size={19} />,
  },
  {
    id: 7,
    title: "Réservé au Super Admin",
    description:
      "Gestion des administrateurs, mode « agir en tant que », suppression définitive d’un compte",
    icon: <Key size={19} />,
  },
];

export function DomainScopeSection() {
  return (
    <WhiteCard className="flex flex-col gap-5">
      <SummaryHeader
        title="Portée de chaque domaine"
        icon={<Info size={22} />}
      />

      <CategoryGrid
        items={domainCategories}
        columns={2}
        className="gap-4"
      />
    </WhiteCard>
  );
}
