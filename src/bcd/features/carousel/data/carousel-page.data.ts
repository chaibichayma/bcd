import type { CarouselSlide } from "../types/carousel.types";

export const carouselSlides: CarouselSlide[] = [
  {
    id: 1,
    title: "Forum Agroalimentaire Méditerranée, 14 et 15 novembre",
    description:
      "Bouton « S’inscrire » · /matchmaking-events/forum-2026",
    image: "/media/images/banniere-forum-2026.jpeg",
    buttonLabel: "S’inscrire",
    link: "/matchmaking-events/forum-2026",
    active: true,
  },
  {
    id: 2,
    title: "Trouvez vos partenaires dans 9 pays",
    description:
      "Bouton « Parcourir les structures » · /structures",
    image: "/media/images/banniere-forum-2026.jpeg",
    buttonLabel: "Parcourir les structures",
    link: "/structures",
    active: true,
  },
  {
    id: 3,
    title: "Faites vérifier votre structure",
    description:
      "Bouton « Découvrir le badge » · /verification",
    image: "/media/images/banniere-forum-2026.jpeg",
    buttonLabel: "Découvrir le badge",
    link: "/verification",
    active: true,
  },
  {
    id: 4,
    title: "Rencontres des PME exportatrices, 11 mars 2027",
    description:
      "Bouton « En savoir plus » · lien à renseigner",
    image: "/media/images/banniere-forum-2026.jpeg",
    buttonLabel: "En savoir plus",
    link: "",
    active: false,
  },
];