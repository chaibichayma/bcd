
import { useMemo, useState } from "react";

import { SummaryHeader } from "@/components/common/summary-header";
import { FilterTabs } from "@/components/common/filter-tabs";
import { Filters } from "@/components/common/filters";
import type { FilterConfig } from "@/components/common/filters";
import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import type { StatusType } from "@/components/common/status-badge";
import { Pagination } from "@/components/common/pagination";
import { AppButton } from "@/components/common/app-button";

import { ContactMessageDetail } from "../components/contact-message-detail";
import { ContactMessageTracking } from "../components/contact-message-tracking";

import { contactMessages } from "../data/contact-messages.data";

import type {
  ContactMessage,
  ContactMessageTab,
  ContactMessageStatus,
  ContactMessageHistory,
} from "../types/contact-messages.types";

// Onglets
const tabs: { label: string; value: ContactMessageTab }[] = [
  { label: "À traiter  4", value: "pending" },
  { label: "Répondus  218", value: "answered" },
  { label: "Archivés  1042", value: "archived" },
];

// Filtres par objet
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

// Filtres par personne
const assignedOptions = [
  { label: "Tout le monde", value: "all" },
  { label: "Personne", value: "Personne" },
  { label: "Patti Smyth (moi)", value: "Patti Smyth (moi)" },
  { label: "Lou Reid", value: "Lou Reid" },
  { label: "Carlos Santanna", value: "Carlos Santanna" },
  { label: "Tina Turnor", value: "Tina Turnor" },
];

// Correspondance des statuts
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
  const [selectedObject, setSelectedObject] = useState<string>("all");
  const [selectedAssignee, setSelectedAssignee] =
    useState<string>("all");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [sortDescending, setSortDescending] = useState<boolean>(true);

  const [selectedMessageId, setSelectedMessageId] =
    useState<number | null>(null);

  const pageSize = 5;

  // Message actuellement sélectionné
  const selectedMessage: ContactMessage | undefined = messages.find(
    (message: ContactMessage) => message.id === selectedMessageId
  );

  // Filtrage et tri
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

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredMessages.length / pageSize)
  );

  const paginatedMessages: ContactMessage[] = filteredMessages.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Changement d'onglet
  const handleTabChange = (value: ContactMessageTab): void => {
    setActiveTab(value);
    setCurrentPage(1);
  };

  // Ouvrir un message
  const handleOpenMessage = (message: ContactMessage): void => {
    setSelectedMessageId(message.id);
  };

  // Retour à la liste
  const handleBackToMessages = (): void => {
    setSelectedMessageId(null);
  };

  // Modifier l'attribution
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

  // Envoyer une réponse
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

  // Archiver un message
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

  // Filtres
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
      className: "min-w-[220px]",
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
      className: "min-w-[180px]",
    },
  ];

  // Colonnes du tableau
  const columns: DataTableColumn<ContactMessage>[] = [
    {
      key: "message",
      header: "Message",
      className: "min-w-[280px]",
      render: (message: ContactMessage) => (
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-sm font-bold text-[#303A75]">
            {message.initials}
          </div>

          <div className="min-w-0">
            <p className="text-base font-bold text-[#202A44]">
              {message.subject}
            </p>

            <p className="mt-1 text-sm text-[#667085]">
              {message.sender} · {message.email}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "excerpt",
      header: "Extrait",
      className: "min-w-[300px] max-w-[420px]",
      render: (message: ContactMessage) => (
        <p className="line-clamp-2 text-base leading-7 text-[#596579]">
          {message.excerpt}
        </p>
      ),
    },
    {
      key: "assignedTo",
      header: "Attribué à",
      className: "min-w-[130px]",
      render: (message: ContactMessage) => (
        <span className="text-base text-[#596579]">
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
        <span className="text-base text-[#596579]">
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
          className="h-[48px] px-5 text-base"
        />
      ),
    },
  ];

  return (
    <div className="w-full space-y-6">
      <SummaryHeader
        title="Messages de contact"
        description="Les messages envoyés depuis le formulaire de contact du site, et ceux adressés aux organisateurs d’événements relayés par BCD."
        titleClassName="text-[32px] font-bold text-[#202A44]"
        descriptionClassName="max-w-[850px] text-xl leading-8 text-[#596579]"
        actions={
          selectedMessage ? (
            <AppButton
              type="button"
              variant="primary"
              label="Retour aux messages"
              onClick={handleBackToMessages}
              className="h-[52px] px-5 text-base"
            />
          ) : undefined
        }
      />

      {!selectedMessage ? (
        <>
          <FilterTabs
            tabs={tabs}
            value={activeTab}
            onChange={handleTabChange}
            size="large"
          />

          <Filters
            searchValue={search}
            onSearchChange={(value: string) => {
              setSearch(value);
              setCurrentPage(1);
            }}
            searchPlaceholder="Nom, email, objet..."
            filters={filters}
          />

          <div className="overflow-hidden rounded-2xl border border-[#DDE3ED] bg-white">
            <DataTable<ContactMessage>
              columns={columns}
              data={paginatedMessages}
              getRowKey={(message: ContactMessage) => message.id}
              emptyMessage="Aucun message ne correspond à votre recherche."
            />

            <div className="border-t border-[#E1E5EB] px-4 py-3">
              <Pagination
                currentPage={currentPage}
                totalItems={filteredMessages.length}
                pageSize={pageSize}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
          {/* Détail du message */}
          <div className="min-w-0 xl:col-span-2">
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

          {/* Suivi du message */}
          <div className="min-w-0 xl:col-span-1">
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
    </div>
  );
}
