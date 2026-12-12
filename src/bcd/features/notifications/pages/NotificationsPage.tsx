
import { useMemo, useState } from "react";
import {
  Bell,
  Check,
  Handshake,
  Building2,
  Megaphone,
  Layers,
  Hourglass,
  Settings,
  Sun,
  Inbox,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PageHeader } from "@/components/common/page-header";
import { AppButton } from "@/components/common/app-button";
import { FilterTabs } from "@/components/common/filter-tabs";
import { WhiteCard } from "@/components/common/white-card";

import { initialNotifications } from "../data/notifications.data";

import type {
  Notification,
  NotificationCategory,
  NotificationIcon,
} from "../types/notifications.types";
import { EmptyState } from "../../../../components/common/empty-state";
import { SummaryHeader } from "../../../../components/common/summary-header";
import { AppCheckbox } from "../../../../components/common/app-checkbox";

type NotificationTab =
  | "all"
  | NotificationCategory
  | "settings";

const iconMap: Record<NotificationIcon, typeof Bell> = {
  account: Inbox,
  event: Handshake,
  structure: Building2,
  announcement: Megaphone,
  content: Layers,
  reminder: Hourglass,
};

const categoryLabels: Record<NotificationCategory, string> = {
  accounts: "Comptes",
  events: "Événements",
  contents: "Contenus",
};

export default function NotificationsPage() {
  const navigate = useNavigate();

  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);

  const [activeTab, setActiveTab] =
    useState<NotificationTab>("all");

  const [emailPreferences, setEmailPreferences] = useState({
    accounts: true,
    events: true,
    contents: true,
  });

  // COMPTEURS
  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  const accountCount = notifications.filter(
    (notification) => notification.category === "accounts"
  ).length;

  const eventCount = notifications.filter(
    (notification) => notification.category === "events"
  ).length;

  const contentCount = notifications.filter(
    (notification) => notification.category === "contents"
  ).length;

  // ONGLETS
  const tabs = [
    { label: `Toutes ${notifications.length}`, value: "all" },
    { label: `Comptes ${accountCount}`, value: "accounts" },
    { label: `Événements ${eventCount}`, value: "events" },
    { label: `Contenus ${contentCount}`, value: "contents" },
    { label: "Paramètres", value: "settings" },
  ] satisfies {
    label: string;
    value: NotificationTab;
  }[];

  // FILTRAGE
  const filteredNotifications = useMemo(() => {
    if (activeTab === "all") {
      return notifications;
    }

    if (activeTab === "settings") {
      return [];
    }

    return notifications.filter(
      (notification) => notification.category === activeTab
    );
  }, [notifications, activeTab]);

  // TOUT MARQUER COMME LU
  const handleMarkAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        isRead: true,
      }))
    );
  };

  // MARQUER UNE NOTIFICATION COMME LUE
  const handleMarkAsRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  // OUVRIR UNE NOTIFICATION
  const handleOpenNotification = (notification: Notification) => {
    handleMarkAsRead(notification.id);
    navigate(notification.target);
  };

  // CHANGER LES PRÉFÉRENCES EMAIL
  const handleToggleEmailPreference = (
    category: keyof typeof emailPreferences
  ) => {
    setEmailPreferences((previous) => ({
      ...previous,
      [category]: !previous[category],
    }));
  };

  // CHANGER D'ONGLET
  const handleTabChange = (value: string) => {
    setActiveTab(value as NotificationTab);
  };

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* 1. EN-TÊTE */}
      <div className="w-full min-w-0">
        <PageHeader
          title="Notifications"
          description="Les alertes de l’administration, rangées par domaine. Chacune est doublée d’un email aux administrateurs du domaine."
        />
      </div>

      {/* 2. ACTIONS */}
      <div className="w-full min-w-0">
        <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">

          <AppButton
            variant="outline-blue"
            label="Tout marquer comme lu"
            icon={<Check size={19} />}
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
            className="w-full min-w-0 sm:w-auto"
          />

          <AppButton
            variant="outline-blue"
            label="Préférences d'email"
            icon={<Sun size={19} />}
            onClick={() => setActiveTab("settings")}
            className="w-full min-w-0 sm:w-auto"
          />

        </div>
      </div>

      {/* 3. ONGLETS */}
      <div className="w-full min-w-0 overflow-x-auto pb-1">
        <FilterTabs
          tabs={tabs}
          value={activeTab}
          onChange={handleTabChange}
          size="large"
          className="max-w-full"
        />
      </div>

      {/* 4. CONTENU PRINCIPAL */}
      <div className="w-full min-w-0">

        {activeTab === "settings" ? (

          /* PRÉFÉRENCES EMAIL */
          <div className="w-full min-w-0">

            <WhiteCard className="w-full min-w-0 p-3 sm:p-5 md:p-6">

              {/* TITRE */}
              <div className="mb-5 flex w-full min-w-0 items-start gap-3 sm:mb-6">

                <div className="min-w-0 flex-1">
                  <SummaryHeader
  title="Préférences d'email"
  description="Choisissez les notifications que vous souhaitez recevoir par email."
  icon={
    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E9EDF5] text-[#303A75] sm:size-11">
      <Settings size={22} />
    </div>
  }
/>
                </div>

              </div>

              {/* OPTIONS */}
              
{/* OPTIONS */}
<div className="grid w-full min-w-0 grid-cols-1 gap-3 lg:grid-cols-2">

  {/* COMPTES */}
  <div className="w-full min-w-0">
    <AppCheckbox
      checked={emailPreferences.accounts}
      onChange={() => handleToggleEmailPreference("accounts")}
      label="Notifications des comptes"
      description="Vérifications, affiliations et gestion des comptes administrateurs."
      className="w-full min-w-0 p-3 sm:p-4"
    />
  </div>

  {/* ÉVÉNEMENTS */}
  <div className="w-full min-w-0">
    <AppCheckbox
      checked={emailPreferences.events}
      onChange={() => handleToggleEmailPreference("events")}
      label="Notifications des événements"
      description="Inscriptions, demandes d'organisation et événements."
      className="w-full min-w-0 p-3 sm:p-4"
    />
  </div>

  {/* CONTENUS */}
  <div className="w-full min-w-0">
    <AppCheckbox
      checked={emailPreferences.contents}
      onChange={() => handleToggleEmailPreference("contents")}
      label="Notifications des contenus"
      description="Publications, nouvelles opportunités et contenus."
      className="w-full min-w-0 p-3 sm:p-4"
    />
  </div>

</div>

            </WhiteCard>
          </div>

        ) : (

          /* 5. LISTE DES NOTIFICATIONS */
          <div className="w-full min-w-0">

            {/* NOMBRE DE NOTIFICATIONS */}
            <div className="mb-3 flex w-full min-w-0 flex-wrap items-center justify-between gap-2">
              <p className="break-words text-sm text-gray-500">
                <span className="font-bold text-gray-700">
                  {filteredNotifications.length} notifications
                </span>{" "}
                correspondent à cette catégorie.
              </p>
            </div>

            {/* CARTE DE LA LISTE */}
            <div className="w-full min-w-0">
              {filteredNotifications.length > 0 ? (

                <WhiteCard className="w-full min-w-0 p-2 sm:p-3 md:p-4">

                  <div className="w-full min-w-0">

                    {filteredNotifications.map((notification) => {
                      const Icon = iconMap[notification.icon];

                      return (

                        /* NOTIFICATION INDIVIDUELLE */
                        <div
                          key={notification.id}
                          className={`w-full min-w-0 border-b border-[#EAECF0] last:border-b-0 ${
                            !notification.isRead ? "bg-[#FAFBFE]" : ""
                          }`}
                        >

                          <div className="flex w-full min-w-0 flex-col gap-3 p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-4">

                            {/* INFORMATIONS */}
                            <div className="flex w-full min-w-0 items-start gap-3 sm:flex-1">

                              {/* ICÔNE */}
                              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-[#303A75] sm:size-11">
                                <Icon size={19} />
                              </div>

                              {/* TITRE ET DESCRIPTION */}
                              <div className="min-w-0 flex-1">
                                <p className="break-words text-sm font-bold leading-snug text-[#202A44] sm:text-base">
                                  {notification.title}
                                </p>

                                <p className="mt-1 break-words text-xs text-[#667085] sm:text-sm">
                                  {categoryLabels[notification.category]}
                                  {" · "}
                                  {notification.date}
                                </p>
                              </div>

                              {/* INDICATEUR NON LU */}
                              {!notification.isRead && (
                                <div className="mt-1 shrink-0">
                                  <span
                                    className="block size-2.5 rounded-full bg-[#25877D]"
                                    title="Non lu"
                                    aria-label="Notification non lue"
                                  />
                                </div>
                              )}

                            </div>

                            {/* ACTIONS */}
                            <div className="w-full min-w-0 sm:w-auto sm:shrink-0">

                              <AppButton
                                variant="outline-blue"
                                label="Ouvrir"
                                onClick={() =>
                                  handleOpenNotification(notification)
                                }
                                className="h-10 w-full min-w-0 px-3 text-sm sm:h-11 sm:w-auto sm:min-w-[110px] sm:px-5"
                              />

                            </div>

                          </div>
                        </div>
                      );
                    })}

                  </div>
                </WhiteCard>

              ) : (

                /* AUCUNE NOTIFICATION */
                <div className="w-full min-w-0">
                  <EmptyState
    title="Aucune notification"
    description="Aucune notification dans cette catégorie pour le moment."
    icon={Bell}
    className="w-full min-w-0"
  />
                </div>

              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
