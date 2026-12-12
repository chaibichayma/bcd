import { useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { createTableActionColumns } from "@/components/common/table-action-columns";
import { PageHeader } from "@/components/common/page-header";
import { FilterTabs } from "@/components/common/filter-tabs";
import { Filters } from "@/components/common/filters";
import type { FilterConfig } from "@/components/common/filters";
import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import type { StatusType } from "@/components/common/status-badge";
import { Pagination } from "@/components/common/pagination";
import { AppButton } from "@/components/common/app-button";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";
import { ContactMessageDetail } from "../components/contact-message-detail";
import { ContactMessageTracking } from "../components/contact-message-tracking";

import { contactMessages } from "../data/contact-messages.data";

import type {
  ContactMessage,
  ContactMessageTab,
  ContactMessageStatus,
  ContactMessageHistory,
} from "../types/contact-messages.types";
import { Plus } from "lucide-react";

// ONGLETS
const tabs: { label: string; value: ContactMessageTab }[] = [
  { label: "À traiter  4", value: "pending" },
  { label: "Répondus  218", value: "answered" },
  { label: "Archivés  1042", value: "archived" },
];

// FILTRES PAR OBJET
const objectOptions = [
  { label: "Tous les objets", value: "all" },
  { label: "Partenariat", value: "Partenariat" },
  { label: "Données personnelles", value: "Données personnelles" },
  { label: "Réclamation", value: "Réclamation" },
  { label: "Événement", value: "Événement" },
  { label: "Rendez-vous", value: "Rendez-vous" },
  { label: "Assistance", value: "Assistance" },
  { label: "Renseignements", value: "Renseignements" },
];

// FILTRES PAR PERSONNE
const assignedOptions = [
  { label: "Tout le monde", value: "all" },
  { label: "Personne", value: "Personne" },
  { label: "Patti Smyth (moi)", value: "Patti Smyth (moi)" },
  { label: "Lou Reid", value: "Lou Reid" },
  { label: "Carlos Santanna", value: "Carlos Santanna" },
  { label: "Tina Turnor", value: "Tina Turnor" },
];

// CORRESPONDANCE DES STATUTS
const statusConfig: Record<
  ContactMessageStatus,
  { status: StatusType; label: string }
> = {
  new: {
    status: "pending",
    label: "Nouveau",
  },
  assigned: {
    status: "active",
    label: "Attribué",
  },
  answered: {
    status: "success",
    label: "Répondu",
  },
  archived: {
    status: "closed",
    label: "Archivé",
  },
};

export function ContactMessagesPage() {
  const [messages, setMessages] =
    useState<ContactMessage[]>(contactMessages);

  const [activeTab, setActiveTab] =
    useState<ContactMessageTab>("pending");

  const [search, setSearch] = useState<string>("");
  const navigate = useNavigate();
  const [selectedObject, setSelectedObject] = useState<string>("all");
  const [selectedAssignee, setSelectedAssignee] =
    useState<string>("all");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [sortDescending, setSortDescending] = useState<boolean>(true);

  const [selectedMessageId, setSelectedMessageId] =
    useState<number | null>(null);

  const [selectedMessageToDelete, setSelectedMessageToDelete] =
  useState<ContactMessage | null>(null);

const [isDeleteDialogOpen, setIsDeleteDialogOpen] =
  useState(false);

  const pageSize = 5;

  // MESSAGE ACTUELLEMENT SÉLECTIONNÉ
  const selectedMessage: ContactMessage | undefined = messages.find(
    (message: ContactMessage) => message.id === selectedMessageId
  );

  // FILTRAGE ET TRI
  const filteredMessages = useMemo<ContactMessage[]>(() => {
    let result = messages.filter((message: ContactMessage) => {
      if (
        activeTab === "pending" &&
        message.status !== "new" &&
        message.status !== "assigned"
      ) {
        return false;
      }

      if (
        activeTab === "answered" &&
        message.status !== "answered"
      ) {
        return false;
      }

      if (
        activeTab === "archived" &&
        message.status !== "archived"
      ) {
        return false;
      }

      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        message.sender.toLowerCase().includes(searchText) ||
        message.email.toLowerCase().includes(searchText) ||
        message.subject.toLowerCase().includes(searchText) ||
        message.excerpt.toLowerCase().includes(searchText);

      const matchesObject =
        selectedObject === "all" ||
        message.category === selectedObject;

      const matchesAssignee =
        selectedAssignee === "all" ||
        message.assignedTo === selectedAssignee;

      return matchesSearch && matchesObject && matchesAssignee;
    });

    result = [...result].sort(
      (a: ContactMessage, b: ContactMessage) =>
        sortDescending
          ? b.receivedAt.localeCompare(a.receivedAt)
          : a.receivedAt.localeCompare(b.receivedAt)
    );

    return result;
  }, [
    messages,
    activeTab,
    search,
    selectedObject,
    selectedAssignee,
    sortDescending,
  ]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredMessages.length / pageSize)
  );

  const paginatedMessages: ContactMessage[] = filteredMessages.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // CHANGEMENT D'ONGLET
  const handleTabChange = (value: ContactMessageTab): void => {
    setActiveTab(value);
    setCurrentPage(1);
  };

  // OUVRIR UN MESSAGE
  const handleOpenMessage = (message: ContactMessage): void => {
    setSelectedMessageId(message.id);
  };

  // RETOUR À LA LISTE
  const handleBackToMessages = (): void => {
    setSelectedMessageId(null);
  };

  // MODIFIER L'ATTRIBUTION
  const handleAssigneeChange = (value: string): void => {
    if (!selectedMessage || selectedMessage.assignedTo === value) return;

    const historyItem: ContactMessageHistory = {
      id: Date.now(),
      title: `Attribué à ${value}`,
      description: "Modification de l'attribution du message",
    };

    setMessages((previous: ContactMessage[]) =>
      previous.map((message: ContactMessage) =>
        message.id === selectedMessage.id
          ? {
              ...message,
              assignedTo: value,
              status:
                message.status === "new" ? "assigned" : message.status,
              history: [...message.history, historyItem],
            }
          : message
      )
    );
  };

  // ENVOYER UNE RÉPONSE
  const handleSendReply = (reply: string): void => {
    if (!selectedMessage || !reply.trim()) return;

    const historyItem: ContactMessageHistory = {
      id: Date.now(),
      title: "Réponse envoyée",
      description: `Réponse envoyée par Patti Smyth · ${new Date().toLocaleString("fr-FR")}`,
    };

    setMessages((previous: ContactMessage[]) =>
      previous.map((message: ContactMessage) =>
        message.id === selectedMessage.id
          ? {
              ...message,
              initialReply: reply.trim(),
              status: "answered",
              history: [...message.history, historyItem],
            }
          : message
      )
    );
  };

  // ARCHIVER UN MESSAGE
  const handleArchiveMessage = (): void => {
    if (!selectedMessage) return;

    const historyItem: ContactMessageHistory = {
      id: Date.now(),
      title: "Message archivé",
      description: "Le message a été archivé.",
    };

    setMessages((previous: ContactMessage[]) =>
      previous.map((message: ContactMessage) =>
        message.id === selectedMessage.id
          ? {
              ...message,
              status: "archived",
              history: [...message.history, historyItem],
            }
          : message
      )
    );

    setSelectedMessageId(null);
    setActiveTab("archived");
    setCurrentPage(1);
  };

  // FILTRES
  const filters: FilterConfig[] = [
    {
      id: "object",
      value: selectedObject,
      placeholder: "Tous les objets",
      options: objectOptions,
      onChange: (value: string): void => {
        setSelectedObject(value);
        setCurrentPage(1);
      },
      className: "w-full min-w-0 sm:min-w-[220px]",
    },
    {
      id: "assignee",
      value: selectedAssignee,
      placeholder: "Tout le monde",
      options: assignedOptions,
      onChange: (value: string): void => {
        setSelectedAssignee(value);
        setCurrentPage(1);
      },
      className: "w-full min-w-0 sm:min-w-[180px]",
    },
  ];

  const handleDeleteMessage = (message: ContactMessage): void => {
  setSelectedMessageToDelete(message);
  setIsDeleteDialogOpen(true);
};

const handleConfirmDelete = (): void => {
  if (!selectedMessageToDelete) return;

  setMessages((previous) =>
    previous.filter(
      (message) => message.id !== selectedMessageToDelete.id
    )
  );

  if (selectedMessageId === selectedMessageToDelete.id) {
    setSelectedMessageId(null);
  }

  setSelectedMessageToDelete(null);
  setIsDeleteDialogOpen(false);
};

const handleCloseDeleteDialog = (): void => {
  setSelectedMessageToDelete(null);
  setIsDeleteDialogOpen(false);
};

const handleEditMessage = (message: ContactMessage): void => {
  navigate("/bcd/messages/new", {
    state: {
      mode: "edit",
      message,
    },
  });
};

const actionColumns = createTableActionColumns<ContactMessage>({
  onDelete: handleDeleteMessage,
  onEdit: handleEditMessage,
});

  // COLONNES DU TABLEAU
  const columns: DataTableColumn<ContactMessage>[] = [
    {
      key: "message",
      header: "Message",
      className: "min-w-[280px] sm:min-w-[320px]",
      render: (message: ContactMessage) => (
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-sm font-bold text-[#303A75] sm:size-11">
            {message.initials}
          </div>

          <div className="min-w-0">
            <p className="break-words text-sm font-bold text-[#202A44] sm:text-base">
              {message.subject}
            </p>

            <p className="mt-1 break-words text-xs text-[#667085] sm:text-sm">
              {message.sender} · {message.email}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "excerpt",
      header: "Extrait",
      className: "min-w-[260px] max-w-[420px] sm:min-w-[300px]",
      render: (message: ContactMessage) => (
        <p className="line-clamp-2 text-sm leading-6 text-[#596579] sm:text-base sm:leading-7">
          {message.excerpt}
        </p>
      ),
    },
    {
      key: "assignedTo",
      header: "Attribué à",
      className: "min-w-[130px]",
      render: (message: ContactMessage) => (
        <span className="text-sm text-[#596579] sm:text-base">
          {message.assignedTo}
        </span>
      ),
    },
    {
      key: "status",
      header: "État",
      className: "min-w-[125px]",
      render: (message: ContactMessage) => {
        const config = statusConfig[message.status];

        return (
          <StatusBadge
            status={config.status}
            label={config.label}
          />
        );
      },
    },
    {
      key: "receivedAt",
      header: "Reçu",
      align: "left",
      showSortIcon: true,
      className: "min-w-[105px]",
      render: (message: ContactMessage) => (
        <span className="whitespace-nowrap text-sm text-[#596579] sm:text-base">
          {message.receivedLabel}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right",
      className: "min-w-[100px]",
      render: (message: ContactMessage) => (
        <AppButton
          type="button"
          variant="outline-blue"
          label="Ouvrir"
          onClick={() => handleOpenMessage(message)}
          className="h-10 px-4 text-sm sm:h-12 sm:px-5 sm:text-base"
        />
      ),
    },

    ...actionColumns,
  ];

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="w-full min-w-0 flex-1">
          <PageHeader
            title="Messages de contact"
            description="Les messages envoyés depuis le formulaire de contact du site, et ceux adressés aux organisateurs d’événements relayés par BCD."
            actions={
          <AppButton
            variant="primary"
            label="Créer un message"
            icon={<Plus size={21} />}
            onClick={() =>
  navigate("/bcd/messages/new", {
    state: { mode: "create" },
  })
}
            className="h-[50px] whitespace-nowrap px-7 text-xl"
          />
        }
          />
        </div>

        {/* ACTION RETOUR */}
        {selectedMessage && (
          <div className="w-full min-w-0 sm:w-auto">
            <AppButton
              type="button"
              variant="primary"
              label="Retour aux messages"
              onClick={handleBackToMessages}
              className="h-10 w-full px-4 text-sm sm:h-12 sm:w-auto sm:px-5 sm:text-base"
            />
          </div>
        )}
      </div>

      {/* LISTE DES MESSAGES */}
      {!selectedMessage ? (
        <>
          {/* ONGLETS */}
          <div className="w-full min-w-0 overflow-x-auto">
            <FilterTabs
              tabs={tabs}
              value={activeTab}
              onChange={(value: string) =>
                handleTabChange(value as ContactMessageTab)
              }
              size="large"
              className="max-w-full"
            />
          </div>

          {/* RECHERCHE ET FILTRES */}
          <div className="w-full min-w-0">
            <Filters
              searchValue={search}
              onSearchChange={(value: string) => {
                setSearch(value);
                setCurrentPage(1);
              }}
              searchPlaceholder="Nom, email, objet..."
              filters={filters}
            />
          </div>

          {/* RÉSULTATS */}
          <div className="grid w-full min-w-0 grid-cols-1 gap-4">

            {/* NOMBRE DE MESSAGES */}
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gray-500">
                <span className="font-bold text-gray-700">
                  {filteredMessages.length} messages
                </span>{" "}
                correspondent à vos critères.
              </p>
            </div>

            {/* TABLEAU */}
            <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE2EA] bg-white shadow-sm">
              <div className="w-full min-w-0 overflow-x-auto">
                <DataTable<ContactMessage>
                  columns={columns}
                  data={paginatedMessages}
                  getRowKey={(message: ContactMessage) => message.id}
                  emptyMessage="Aucun message ne correspond à votre recherche."
                />
              </div>

              {/* PAGINATION */}
              <div className="w-full min-w-0 border-t border-[#E1E5EB] p-3 sm:p-4">
                <Pagination
                  currentPage={currentPage}
                  totalItems={filteredMessages.length}
                  pageSize={pageSize}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            </section>
          </div>
        </>
      ) : (
        /* DÉTAIL ET SUIVI DU MESSAGE */
        <div className="grid w-full min-w-0 grid-cols-1 items-start gap-4 sm:gap-6 xl:grid-cols-3">

          {/* DÉTAIL DU MESSAGE */}
          <div className="w-full min-w-0 xl:col-span-2">
            <ContactMessageDetail
              key={selectedMessage.id}
              subject={selectedMessage.subject}
              sender={selectedMessage.sender}
              email={selectedMessage.email}
              initials={selectedMessage.initials}
              content={selectedMessage.content}
              receivedAt={selectedMessage.receivedLabel}
              initialReply={selectedMessage.initialReply}
              onSendReply={handleSendReply}
              onArchive={handleArchiveMessage}
            />
          </div>

          {/* SUIVI DU MESSAGE */}
          <div className="w-full min-w-0 xl:col-span-1">
            <ContactMessageTracking
              assignee={selectedMessage.assignedTo}
              assigneeOptions={assignedOptions.filter(
                (option) => option.value !== "all"
              )}
              onAssigneeChange={handleAssigneeChange}
              history={selectedMessage.history}
            />
          </div>
        </div>
      )}

      <ConfirmationDialog
  open={isDeleteDialogOpen}
  onClose={handleCloseDeleteDialog}
  onConfirm={handleConfirmDelete}
  title="Confirmer la suppression"
  description={
    <>
      Êtes-vous sûre de vouloir supprimer le message de{" "}
      <strong>{selectedMessageToDelete?.sender}</strong> ayant pour objet{" "}
      <strong>{selectedMessageToDelete?.subject}</strong> ?
      Cette action est irréversible.
    </>
  }
  confirmLabel="Confirmer la suppression"
  cancelLabel="Annuler"
  variant="danger"
/>
    </div>
  );
}
