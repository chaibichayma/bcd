
import { useState } from "react";
import { Grid2X2 } from "lucide-react";

import type { HistoryItem } from "@/components/common/history-section";

import { INITIAL_IDENTITY, INITIAL_NAVIGATION } from "../../data/settings.data";

import type {
  NavigationItem,
  NavigationSettings,
  PlatformIdentity,
} from "../../types/settings.types";

import { IdentityForm } from "./identity/IdentityForm";
import { NavigationCard } from "./navigation/NavigationCard";
import { NavigationItemEditor } from "./navigation/NavigationItemEditor";

export function NavigationSection() {
  // État de l'identité
  const [identity, setIdentity] =
    useState<PlatformIdentity>(INITIAL_IDENTITY);

  // État de la navigation
  const [navigation, setNavigation] =
    useState<NavigationSettings>(INITIAL_NAVIGATION);

  // État de modification d'un groupe
  const [editingItem, setEditingItem] =
    useState<NavigationItem | null>(null);

  const [editedLinks, setEditedLinks] = useState("");

  // Modifier les champs d'identité
  const handleIdentityChange = (
    field: keyof PlatformIdentity,
    value: string
  ) => {
    setIdentity((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Préparer les données pour HistorySection
  const history: HistoryItem[] = navigation.items.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.links.join(", "),
    icon: <Grid2X2 size={17} />,
  }));

  // Sélectionner un groupe à modifier
  const handleEdit = (historyItem: HistoryItem) => {
    const selectedItem = navigation.items.find(
      (item) => item.id === historyItem.id
    );

    if (!selectedItem) return;

    setEditingItem(selectedItem);
    setEditedLinks(selectedItem.links.join(", "));
  };

  // Valider la modification
  const handleUpdate = () => {
    if (!editingItem) return;

    const links = editedLinks
      .split(",")
      .map((link) => link.trim())
      .filter(Boolean);

    setNavigation((previous) => ({
      ...previous,
      items: previous.items.map((item) =>
        item.id === editingItem.id
          ? { ...item, links }
          : item
      ),
    }));

    setEditingItem(null);
    setEditedLinks("");
  };

  // Enregistrer les réglages
  const handleSave = () => {
    console.log("Identité :", identity);
    console.log("Navigation :", navigation);

    // À connecter à l'API backend.
  };

  return (
    <div className="w-full min-w-0 space-y-6">


      {/* Carte Navigation et pied de page */}
      <NavigationCard
        savedAt={navigation.savedAt}
        history={history}
        onEditItem={handleEdit}
        onSave={handleSave}
        editor={
          editingItem ? (
            <NavigationItemEditor
              title={editingItem.title}
              links={editedLinks}
              onLinksChange={setEditedLinks}
              onSave={handleUpdate}
              onCancel={() => {
                setEditingItem(null);
                setEditedLinks("");
              }}
            />
          ) : null
        }
      />

    </div>
  );
}
