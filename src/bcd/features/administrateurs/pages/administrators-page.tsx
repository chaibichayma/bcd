
import { useMemo, useState } from "react";
import { Users } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { AppButton } from "@/components/common/app-button";
import { Pagination } from "@/components/common/pagination";

import { administratorsData } from "../data/administrators.data";
import type { Administrator } from "../types/administrators.types";
import { AdministratorsTable } from "../components/administrators-table";
import { DomainScopeSection } from "../components/domain-scope-section";

export function AdministratorsPage() {
  const [administrators, setAdministrators] =
    useState<Administrator[]>(administratorsData);

  const [currentPage, setCurrentPage] = useState(1);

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

  // NOMBRE D'ADMINISTRATEURS ACTIFS ET SUSPENDUS
  const activeCount = administrators.filter(
    (admin) => admin.status === "active"
  ).length;

  const suspendedCount = administrators.filter(
    (admin) => admin.status === "suspended"
  ).length;

  // ACTIVER OU SUSPENDRE UN ADMINISTRATEUR
  const handleToggleStatus = (id: number) => {
    setAdministrators((previous) =>
      previous.map((admin) =>
        admin.id === id
          ? {
              ...admin,
              status:
                admin.status === "active"
                  ? "suspended"
                  : "active",
            }
          : admin
      )
    );
  };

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

        {/* ACTION PRINCIPALE */}
        <div className="w-full min-w-0 sm:w-auto">
          <AppButton
            type="button"
            variant="primary"
            label="Ajouter un administrateur"
            icon={<Users size={19} />}
            className="h-10 w-full px-4 text-sm sm:h-12 sm:w-auto sm:px-5 sm:text-base lg:h-[60px] lg:px-6 lg:text-lg"
          />
        </div>
      </div>

      {/* RÉSULTATS */}
      <div className="grid w-full min-w-0 grid-cols-1 gap-4">

        {/* TABLEAU */}
        <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE3ED] bg-white shadow-sm">
          <div className="w-full min-w-0 overflow-x-auto">
            <AdministratorsTable
              administrators={paginatedAdministrators}
              onManageAdministrator={(id) => {
                console.log("Gérer l'administrateur :", id);
              }}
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
      </div>

      {/* PÉRIMÈTRE DES DOMAINES */}
      <div className="w-full min-w-0">
        <DomainScopeSection />
      </div>

    </div>
  );
}
