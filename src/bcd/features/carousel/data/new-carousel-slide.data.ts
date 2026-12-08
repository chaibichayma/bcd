
import type {
  CarouselSlideFormData,
  CarouselSlidePageData,
} from "../types/carousel.types";

export const newCarouselSlidePageData: CarouselSlidePageData = {
  title: "Nouvelle diapositive",
  breadcrumbItems: [
    {
      label: "Carrousel de l’accueil",
      href: "/bcd/carousel",
    },
    {
      label: "Nouvelle diapositive",
    },
  ],
};

export const initialCarouselSlideFormData: CarouselSlideFormData = {
  title: "",
  subtitle: "",
  buttonLabel: "",
  buttonLink: "",
  startDate: "",
  endDate: "",
  image: "/media/images/default-carousel.jpeg",
};
