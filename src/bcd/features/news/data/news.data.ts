
import type { NewsItem } from "../types/news.types";

export const initialNews: NewsItem[] = [
  {
    id: 1,
    title: "Ouverture des inscriptions au Forum Agroalimentaire",
    category: "news",
    categoryLabel: "Actualité",
    author: "Tina Turnor",
    languages: "FR + EN",
    status: "published",
    statusLabel: "Publiée",
    publicationDate: "1er oct. 2026",
    publicationSort: 20261001,
  },
  {
    id: 2,
    title: "Guide pratique : exporter vers l’Union européenne",
    category: "resource",
    categoryLabel: "Ressource",
    resourceType: "guide PDF",
    author: "Tina Turnor",
    languages: "FR + EN",
    status: "published",
    statusLabel: "Publiée",
    publicationDate: "18 sept. 2026",
    publicationSort: 20260918,
  },
  {
    id: 3,
    title: "Les filières agroalimentaires de la rive sud en chiffres",
    category: "resource",
    categoryLabel: "Ressource",
    resourceType: "étude",
    author: "Tina Turnor",
    languages: "FR + EN",
    status: "scheduled",
    statusLabel: "Programmée le 4 nov.",
    publicationSort: 20261104,
  },
  {
    id: 4,
    title: "Bilan des Rencontres Énergies renouvelables",
    category: "news",
    categoryLabel: "Actualité",
    author: "Carlos Santanna",
    languages: "FR seul",
    status: "draft",
    statusLabel: "Brouillon",
  },
  {
    id: 5,
    title: "Les opportunités du marché méditerranéen",
    category: "resource",
    categoryLabel: "Ressource",
    resourceType: "étude",
    author: "Tina Turnor",
    languages: "EN seul",
    status: "published",
    statusLabel: "Publiée",
    publicationDate: "15 sept. 2026",
    publicationSort: 20260915,
  },
  {
    id: 6,
    title: "Rencontre avec les acteurs de l’agroalimentaire",
    category: "news",
    categoryLabel: "Actualité",
    author: "Carlos Santanna",
    languages: "FR + EN",
    status: "draft",
    statusLabel: "Brouillon",
  },
];

export const newsCategoryOptions = [
  { label: "Actualités et ressources", value: "all" },
  { label: "Actualités", value: "news" },
  { label: "Ressources", value: "resource" },
];

export const newsStatusOptions = [
  { label: "Tous les états", value: "all" },
  { label: "Publiées", value: "published" },
  { label: "Programmées", value: "scheduled" },
  { label: "Brouillons", value: "draft" },
];

export const newsLanguageOptions = [
  { label: "Toutes", value: "all" },
  { label: "FR + EN", value: "FR + EN" },
  { label: "FR seul", value: "FR seul" },
  { label: "EN seul", value: "EN seul" },
];

export const newsTotalCount = 146;

export const newsStatusStyles = {
  published: "bg-[#E8F5EF] text-[#087443]",
  scheduled: "bg-[#FFF5DF] text-[#856315]",
  draft: "bg-[#EEF1F6] text-[#48566A]",
};
