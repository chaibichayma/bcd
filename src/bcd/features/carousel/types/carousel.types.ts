import { HistoryItem } from "../../../../components/common/history-section";

export interface CarouselPageData {
  title: string;
  description: string;
  activeSlides: number;
  maxSlides: number;
  minSlides: number;
  infoMessage: string;
}

export interface CarouselAction {
  label: string;
  path: string;
}


export interface CarouselSlide extends HistoryItem {
  image: string;
  buttonLabel: string;
  link: string;
  active: boolean;
}


export interface CarouselSlide {
  id: string | number;
  title: string;
  description: string;
  image: string;
  buttonLabel: string;
  link: string;
  active: boolean;
}

export interface CarouselSlideFormData {
  title: string;
  subtitle: string;
  buttonLabel: string;
  buttonLink: string;
  startDate: string;
  endDate: string;
  image: string;
}

export interface CarouselSlidePageData {
  title: string;
  breadcrumbItems: {
    label: string;
    href?: string;
  }[];
}
