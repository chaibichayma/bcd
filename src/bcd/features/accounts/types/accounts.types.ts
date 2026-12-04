
export interface Account {
  // Informations principales
  id: number;
  name: string;
  email: string;
  initials?: string;
  type: string;
  sector?: string;
  country: string;
  affiliation: string;

  // Informations personnelles
  function?: string;
  phone?: string;
  civility?: string;
  ageRange?: string;

  // Informations complémentaires
  languages?: string[];
  seeking?: string;
  discreetNavigation?: boolean;

  // Statut du compte
  status: "active" | "suspended" | "email_unconfirmed";

  // Vérification de l'email
  verification: "verified" | "unverified" | "in_progress";

  // Date d'inscription
  registeredAt: string;
}
