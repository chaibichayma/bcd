
import { useState } from "react";
import { useParams } from "react-router-dom";
import { CalendarX, Info } from "lucide-react";
import { Participant } from "../components/participant";
import { initialEvents } from "../data/events.data";
import type { EventTab } from "../components/event-details-header";
import {
  organizers,
  sponsorsPartners,
  documents,
  programDays,
} from "../data/contents-section.data";

import {
  eventDetailsTabs,
  eventConfigurationTabs,
} from "../data/event-details.data";

import { EventDetailsBreadcrumb } from "../components/event-details-breadcrumb";
import { EventDetailsHeader } from "../components/event-details-header";
import { EventInformationSection } from "../components/event-information-section";

import { EmptyState } from "@/components/common/empty-state";
import { InfoAlert } from "@/components/common/info-alert";
import { MainTabsNavigation } from "@/components/common/main-tabs-navigation";
import { TabsNavigation } from "@/components/common/tabs-navigation";
import { EventDaysSection } from "../components/event-days-section";
import { EventSaveBar } from "../components/event-save-bar";
import { EventSessionsSection } from "../components/event-sessions-section";
import { EventSessionEditor } from "../components/event-session-editor";
import { EventDaysSummary } from "../components/event-days-summary";
import { EventInscriptionsSection } from "../components/event-inscriptions-section";
import { AppointmentSettingsForm } from "../components/appointment-settings-form";
import { publicationChecklist } from "../data/publication-checklist.data";
import { ContentsSection } from "../components/contents-section";
import { ReferencingSection } from "../components/referencing-section";

import {
  initialEventSeo,
  initialEventSlug,
} from "../data/event-seo.data";

import {
  initialSharingIndexing,
} from "../data/sharing-indexing.data";
import { EventSeoData } from "../types/event-seo.types";
import { RendezVous } from "../components/RendezVous";
import { Statistiques } from "../components/statistiques";
import { Messages } from "../components/messages";
import { JourJ } from "../components/jour-j";

export function NetworkingEventDetailsPage() {
  const { id } = useParams();

  // Onglet principal sélectionné par défaut
  const [activeMainTab, setActiveMainTab] = useState("configuration");

  // Sous-onglet sélectionné par défaut
  const [activeConfigurationTab, setActiveConfigurationTab] =
    useState("informations");

  const handleCancel = () => {
  console.log("Annuler les modifications");
};


const handleSave = () => {
  console.log("Enregistrer les modifications");
};

const [eventSeo, setEventSeo] = useState<EventSeoData>(initialEventSeo);

const [eventSlug, setEventSlug] = useState(initialEventSlug);

const [sharingImage, setSharingImage] = useState(
  initialSharingIndexing.image
);

const [indexingEnabled, setIndexingEnabled] = useState(
  initialSharingIndexing.indexingEnabled
);

const handleSeoChange = (
  language: "fr" | "en",
  field: "title" | "description",
  value: string
) => {
  setEventSeo((prev) => ({
    ...prev,
    [language]: {
      ...prev[language],
      [field]: value,
    },
  }));
};



  // Récupération de l'événement
  const event = initialEvents.find(
    (item) => item.id === Number(id)
  );

  // Si l'événement n'existe pas
  if (!event) {
    return (
      <div className="min-h-screen bg-[#F0F3FA] p-6">
        <div className="mx-auto max-w-[1800px]">
          <EmptyState
            icon={CalendarX}
            title="Événement introuvable"
            description="L'événement demandé n'existe pas ou n'est plus disponible."
            className="min-h-[400px]"
          />
        </div>
      </div>
    );
  }

  // Actions du header
  const handlePreview = () => {
    // À connecter à la fonctionnalité d'aperçu.
  };

  const handlePublish = () => {
    // À connecter à la fonctionnalité de publication.
  };

  // Filtrage des onglets selon le statut de l'événement
  const visibleTabs =
    event.status === "closed"
      ? eventDetailsTabs.filter((tab) =>
          [
            "configuration",
            "participants",
            "appointments",
            "statistics",
          ].includes(tab.value)
        )
      : eventDetailsTabs;

  // Affichage de la navigation selon le statut
  const canShowNavigation =
    event.status === "published" ||
    event.status === "withdrawn" ||
    event.status === "closed";

  return (
    <div className="min-h-screen  p-6">
      <div className="mx-auto max-w-[1800px] space-y-5">

        {/* Breadcrumb */}
        <EventDetailsBreadcrumb eventTitle={event.title} />

        {/* Header */}
        <EventDetailsHeader
  event={event}
  activeTab={activeMainTab as EventTab}
  onPreview={() => console.log("Voir sur le site")}
  onOtherActions={() => console.log("Autres actions")}
  onRegisterMember={() => console.log("Inscrire un membre")}
  onExportParticipants={() => console.log("Exporter les participants")}
  onCreateAppointment={() => console.log("Créer un rendez-vous")}
  onExportAppointments={() => console.log("Exporter les rendez-vous")}
  onMessageAll={() => console.log("Message à tous")}
  onExportReport={() => console.log("Exporter le bilan")}
  onExportData={() => console.log("Exporter les données")}
/>

        {/* Alerte brouillon */}
        {event.status === "draft" && (
          <InfoAlert
            type="info"
            icon={<Info size={21} />}
            description={
              <>
                Pré-rempli depuis la demande de l{" "}
                <strong>Office méditerranéen des PME</strong>{" "}
                reçue le 23 octobre. L'événement reste invisible jusqu'à sa publication.
              </>
            }
          />
        )}

        {/* Navigation principale */}
        {canShowNavigation && (
          <MainTabsNavigation
            tabs={visibleTabs}
            activeTab={activeMainTab}
            onTabChange={setActiveMainTab}
          />
        )}

        {/* Sous-navigation Configuration */}
        {canShowNavigation && activeMainTab === "configuration" && (
          <TabsNavigation
            tabs={eventConfigurationTabs}
            activeTab={activeConfigurationTab}
            onTabChange={setActiveConfigurationTab}
          />
        )}

        {/* Contenu de Configuration */}
        {canShowNavigation && activeMainTab === "configuration" && (
          <div className="w-full">

            {/* Informations */}
           {activeConfigurationTab === "informations" && (
  <EventInformationSection
    key={event.id}
    event={event}
  />
)}

           {/* Sessions et capacités */}
{activeConfigurationTab === "sessions" && (
  <>
    <EventSessionsSection
      onAddSession={() => {
        console.log("Ajouter une session");
      }}
      onEditSession={(session) => {
        console.log("Modifier la session :", session);
      }}
      onCorrectRooms={() => {
        console.log("Corriger les rooms");
      }}
    />

    <div className="mt-5 grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">

  {/* Éditeur de session */}
  <EventSessionEditor
    onSave={(session) => {
      console.log("Session enregistrée :", session);
    }}
  />

  {/* Récapitulatif par jour */}
  <EventDaysSummary
    data={[
      {
        id: 1,
        day: "Samedi 14",
        slotsPerPerson: 14,
        possibleAppointments: 980,
      },
      {
        id: 2,
        day: "Dimanche 15",
        slotsPerPerson: 7,
        possibleAppointments: 595,
      },
    ]}
  />

</div>
  </>
)}

            {/* Inscriptions */}
{activeConfigurationTab === "inscriptions" && (
  <EventInscriptionsSection
    event={event}
    onCancel={() => console.log("Annuler les modifications")}
    onSave={() => console.log("Enregistrer les modifications")}
    onEditQuestion={(question) => {
      console.log("Modifier la question :", question.name);
    }}
  />
)}

            {/* Rendez-vous et rappels */}
           {activeConfigurationTab === "rendez-vous" && (
  <AppointmentSettingsForm
  event={event}
  publicationChecklist={publicationChecklist}
  onCancel={handleCancel}
  onSave={handleSave}
/>
)}

            {/* Contenus */}
{activeConfigurationTab === "contenus" && (
  <ContentsSection
    organizers={organizers}
    sponsorsPartners={sponsorsPartners}
    documents={documents}
    programDays={programDays}
    publicationChecklist={publicationChecklist}
    event={event}
    accessControlEnabled={true}
    onRemoveOrganizer={(id) => console.log("Supprimer organisateur :", id)}
    onAddOrganizer={() => console.log("Ajouter organisateur")}
    onRemoveSponsorPartner={(id) => console.log("Supprimer sponsor/partenaire :", id)}
    onAddRegisteredPartner={() => console.log("Ajouter structure inscrite")}
    onAddExternalPartner={() => console.log("Ajouter entité externe")}
    onEditDocument={(document) => console.log("Modifier document :", document)}
    onAddDocument={() => console.log("Ajouter document")}
    onAddProgramLine={(dayId) => console.log("Ajouter ligne :", dayId)}
    onEditProgramLine={(item) => console.log("Modifier ligne :", item)}
    onAccessControlChange={(enabled) => console.log("Contrôle accès :", enabled)}
    onCancel={handleCancel}
    onSave={handleSave}
  />
)}

            {/* Référencement */}
            {activeConfigurationTab === "referencement" && (
  <ReferencingSection
    seo={eventSeo}
    slug={eventSlug}
    sharingImage={sharingImage}
    indexingEnabled={indexingEnabled}
    publicationChecklist={publicationChecklist}
    onSeoChange={handleSeoChange}
    onSlugChange={setEventSlug}
    onChooseImage={() => {
      console.log("Choisir une image de partage");
    }}
    onIndexingChange={setIndexingEnabled}
    onCancel={handleCancel}
    onSave={handleSave}
  />
)}
          </div>
        )}

        {/* Autres sections principales à ajouter progressivement */}
        {/* Contenu des autres sections principales */}

{/* Participants */}
{canShowNavigation && activeMainTab === "participants" && (
  <Participant />
)}

{/* Rendez-vous */}
{canShowNavigation && activeMainTab === "appointments" && (
  <RendezVous
    onManageAppointment={(appointment) => {
      console.log("Gérer le rendez-vous :", appointment);
    }}
  />
)}

{/* Jour J */}
{canShowNavigation && activeMainTab === "event-day" && (
  <div className="w-full">
    <JourJ />
  </div>
)}

{/* Messages */}
{canShowNavigation && activeMainTab === "messages" && (
  <div className="w-full">
    <Messages />
  </div>
)}

{/* Statistiques */}
{canShowNavigation && activeMainTab === "statistics" && (
  <Statistiques />
)}
        {/* Barre de sauvegarde - uniquement dans Informations */}
{canShowNavigation &&
  activeMainTab === "configuration" &&
  activeConfigurationTab === "informations" && (
    <EventSaveBar
      onCancel={() => console.log("Annuler les modifications")}
      onSave={() => console.log("Enregistrer les modifications")}
    />
  )}

      </div>
    </div>
  );
}
