
import { useMemo, useState } from "react";
import { Users } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { AppButton } from "@/components/common/app-button";
import { Pagination } from "@/components/common/pagination";

import { administratorsData } from "../data/administrators.data";
import type { Administrator } from "../types/administrators.types";

import { AdministratorsTable } from "../components/administrators-table";
import { DomainScopeSection } from "../components/domain-scope-section";
import { AdministratorForm } from "../components/administrator-form";

type FormMode = "create" | "edit" | null;

export function AdministratorsPage() {
  const [administrators, setAdministrators] =
    useState<Administrator[]>(administratorsData);

  const [currentPage, setCurrentPage] = useState(1);

  const [formMode, setFormMode] = useState<FormMode>(null);

  const [selectedAdmin, setSelectedAdmin] =
    useState<Administrator | null>(null);

  const pageSize = 5;

  // PAGINATION
  const totalItems = administrators.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize)
  );

  const paginatedAdministrators = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;

    return administrators.slice(
      startIndex,
      startIndex + pageSize
    );
  }, [administrators, currentPage]);

  // OUVRIR LE FORMULAIRE D'AJOUT
  const handleAdd = () => {
    setSelectedAdmin(null);
    setFormMode("create");
  };

  // OUVRIR LE FORMULAIRE DE MODIFICATION
  const handleEdit = (admin: Administrator) => {
    setSelectedAdmin(admin);
    setFormMode("edit");
  };

  // SUPPRIMER UN ADMINISTRATEUR
  const handleDelete = (admin: Administrator) => {
    setAdministrators((previous) =>
      previous.filter((item) => item.id !== admin.id)
    );

    setCurrentPage((previous) =>
      Math.min(
        previous,
        Math.max(1, Math.ceil((administrators.length - 1) / pageSize))
      )
    );
  };

  // ENREGISTRER UN ADMINISTRATEUR
  const handleSave = (savedAdmin: Administrator) => {
    if (formMode === "edit") {
      setAdministrators((previous) =>
        previous.map((admin) =>
          admin.id === savedAdmin.id ? savedAdmin : admin
        )
      );
    } else {
      setAdministrators((previous) => [
        savedAdmin,
        ...previous,
      ]);

      setCurrentPage(1);
    }

    setFormMode(null);
    setSelectedAdmin(null);
  };

  // ANNULER ET RETOURNER À LA LISTE
  const handleCancel = () => {
    setFormMode(null);
    setSelectedAdmin(null);
  };

  // AFFICHER LE FORMULAIRE SELON L'ACTION
  if (formMode !== null) {
    return (
      <AdministratorForm
        administrator={
          formMode === "edit" ? selectedAdmin : null
        }
        onSave={handleSave}
        onCancel={handleCancel}
      />
    );
  }

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">
      {/* EN-TÊTE */}
      <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="w-full min-w-0 flex-1">
          <PageHeader
            title="Administrateurs"
            description="Gérez les comptes, les rôles et les accès des administrateurs de votre plateforme."
          />
        </div>

        <div className="w-full min-w-0 sm:w-auto">
          <AppButton
            type="button"
            variant="primary"
            label="Ajouter un administrateur"
            icon={<Users size={19} />}
            onClick={handleAdd}
            className="h-10 w-full px-4 text-sm sm:h-12 sm:w-auto sm:px-5 sm:text-base lg:h-[60px] lg:px-6 lg:text-lg"
          />
        </div>
      </div>

      {/* TABLEAU */}
      <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE3ED] bg-white shadow-sm">
        <div className="w-full min-w-0 overflow-x-auto">
          <AdministratorsTable
            administrators={paginatedAdministrators}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        </div>

        {/* PAGINATION */}
        <div className="w-full min-w-0 border-t border-[#DDE3ED] p-3 sm:px-4 sm:py-4 md:px-6">
          <Pagination
            currentPage={currentPage}
            totalItems={totalItems}
            pageSize={pageSize}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>

      {/* PÉRIMÈTRE DES DOMAINES */}
      <div className="w-full min-w-0">
        <DomainScopeSection />
      </div>
    </div>
  );
}
