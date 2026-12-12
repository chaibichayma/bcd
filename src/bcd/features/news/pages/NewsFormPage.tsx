
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { AppButton } from "@/components/common/app-button";

import type { NewsItem } from "../types/news.types";

interface NewsFormLocationState {
  item?: NewsItem;
}

export default function NewsFormPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const state = location.state as NewsFormLocationState | null;

  const item = state?.item;

  const isEditMode = Boolean(id);
  const isResource = location.pathname.includes("/resources/");

  const pageTitle = isResource
    ? isEditMode
      ? "Modifier une ressource"
      : "Ajouter une ressource"
    : isEditMode
      ? "Modifier une actualité"
      : "Ajouter une actualité";

  const handleBack = () => {
    navigate("/bcd/news");
  };

  const handleSave = () => {
    console.log(
      isEditMode ? "Modification :" : "Création :",
      item
    );

    // À connecter au formulaire et au backend.
  };

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title={pageTitle}
          description={
            isEditMode
              ? "Modifiez les informations et le contenu."
              : "Renseignez les informations du nouveau contenu."
          }
        />

        <AppButton
          variant="secondary"
          label="Retour"
          icon={<ArrowLeft size={18} />}
          onClick={handleBack}
          className="w-full sm:w-auto"
        />
      </div>

      <section className="w-full rounded-2xl border border-[#DCE1EA] bg-white p-5 shadow-sm sm:p-7">

        {isEditMode && item && (
          <p className="mb-5 text-sm text-[#667085]">
            Élément sélectionné :{" "}
            <strong className="text-[#202A44]">
              {item.title}
            </strong>
          </p>
        )}

        {!isEditMode && (
          <p className="text-[#667085]">
            Nouveau contenu : {isResource ? "Ressource" : "Actualité"}.
          </p>
        )}

        {/* Ajouter ici les champs du formulaire */}

        <div className="mt-7 flex justify-end">
          <AppButton
            variant="primary"
            label={isEditMode ? "Enregistrer les modifications" : "Créer"}
            onClick={handleSave}
          />
        </div>
      </section>
    </div>
  );
}
