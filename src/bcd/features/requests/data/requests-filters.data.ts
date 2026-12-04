
export const requestsFilters = {
  statuses: [
    { label: "Tous les statuts", value: "" },
    { label: "À instruire", value: "pending" },
    { label: "Sans réponse de la structure", value: "no_response" },
    { label: "Échange en cours", value: "in_progress" },
    { label: "Contacté hors plateforme", value: "contacted" },
    { label: "Décidées", value: "decided" },
  ],

  sorting: [
    { label: "Plus anciennes d’abord", value: "oldest" },
    { label: "Plus récentes d’abord", value: "newest" },
  ],
};
