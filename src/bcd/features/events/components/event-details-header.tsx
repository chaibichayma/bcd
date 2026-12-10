
import {
  CalendarDays,
  Video,
  Building2,
  Eye,
  List,
  UserPlus,
  Download,
  Plus,
  RefreshCw,
  Send,
  Info,
} from "lucide-react";

import { EventDateBadge } from "@/components/common/event-date-badge";
import { DetailPageHeader } from "@/components/common/detail-page-header";
import { AppButton } from "@/components/common/app-button";
import { IconText } from "@/components/common/icon-text";
import { StatusBadge } from "@/components/common/status-badge";

import type { NetworkingEvent } from "../types/events.types";

export type EventTab =
  | "configuration"
  | "participants"
  | "appointments"
  | "event-day"
  | "messages"
  | "statistics";

interface EventDetailsHeaderProps {
  event: NetworkingEvent;
  activeTab: EventTab;
  onPreview: () => void;
  onOtherActions: () => void;
  onRegisterMember: () => void;
  onExportParticipants: () => void;
  onCreateAppointment: () => void;
  onExportAppointments: () => void;
  onMessageAll: () => void;
  onExportReport: () => void;
  onExportData: () => void;
}

export function EventDetailsHeader({
  event,
  activeTab,
  onPreview,
  onOtherActions,
  onRegisterMember,
  onExportParticipants,
  onExportAppointments,
  onCreateAppointment,
  onMessageAll,
  onExportReport,
  onExportData,
}: EventDetailsHeaderProps) {
  const statusConfig = {
    published: {
      label: `Publié · inscriptions ouvertes jusqu’au ${
        event.registrationDeadline ?? "date à définir"
      }`,
    },
    draft: {
      label: "Brouillon · invisible sur le site",
    },
    withdrawn: {
      label: "Retiré",
    },
    closed: {
      label: "Clos",
    },
  } as const;

  const headerActions = {
    configuration: (
      <div className="flex w-full min-w-0 flex-wrap items-center gap-2">
        <AppButton
          variant="secondary"
          label="Voir sur le site"
          icon={<Eye size={20} />}
          onClick={onPreview}
        />
        <AppButton
          variant="secondary"
          label="Autres actions"
          icon={<List size={20} />}
          onClick={onOtherActions}
        />
      </div>
    ),

    participants: (
      <div className="flex w-full min-w-0 flex-wrap items-center gap-2">
        <AppButton
          variant="secondary"
          label="Inscrire un membre"
          icon={<UserPlus size={20} />}
          onClick={onRegisterMember}
        />
        <AppButton
          variant="secondary"
          label="Exporter"
          icon={<Download size={20} />}
          onClick={onExportParticipants}
        />
      </div>
    ),

    appointments: (
      <div className="flex w-full min-w-0 flex-wrap items-center gap-2">
        <AppButton
          variant="burgundy"
          label="Créer un rendez-vous"
          icon={<Plus size={20} />}
          onClick={onCreateAppointment}
        />
        <AppButton
          variant="secondary"
          label="Exporter"
          icon={<Download size={20} />}
          onClick={onExportAppointments}
        />
      </div>
    ),

    "event-day": (
      <div className="flex w-full min-w-0 flex-wrap items-center gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-[#667085]">
          <RefreshCw size={16} className="shrink-0" />
          <span className="text-base sm:text-lg">
            Mis à jour à 14 h 41
          </span>
        </div>

        <AppButton
          variant="burgundy"
          label="Message à tous"
          icon={<Send size={20} />}
          onClick={onMessageAll}
        />
      </div>
    ),

    messages: null,

    statistics: (
      <div className="flex w-full min-w-0 flex-wrap items-center gap-3">
        <div className="flex min-w-0 items-center gap-2 text-[#667085]">
          <Info size={16} className="shrink-0" />
          <span className="text-base sm:text-lg">Provisoire</span>
        </div>

        <AppButton
          variant="secondary"
          label="Exporter le bilan (PDF)"
          icon={<Download size={20} />}
          onClick={onExportReport}
        />

        <AppButton
          variant="secondary"
          label="Exporter les données"
          icon={<Download size={20} />}
          onClick={onExportData}
        />
      </div>
    ),
  };

  return (
    <div className="w-full min-w-0">
      <DetailPageHeader
        title={event.title}
        dateBadge={
          <EventDateBadge
            day={event.day}
            month={event.month}
            className="!size-[64px] !rounded-xl sm:!size-[72px] sm:!rounded-2xl md:!size-[80px]"
          />
        }
        metadata={
          <>
            <IconText icon={CalendarDays} title={event.dateLabel} />
            <IconText icon={Video} title={event.format} />
            <IconText
              icon={Building2}
              title={event.organizer ?? "Organisateur à définir"}
            />
          </>
        }
        status={
          <StatusBadge
            status={event.status}
            label={statusConfig[event.status].label}
          />
        }
        actions={headerActions[activeTab]}
      />
    </div>
  );
}
