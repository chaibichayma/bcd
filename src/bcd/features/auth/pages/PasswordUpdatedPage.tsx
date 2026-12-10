
import { CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { AuthLayout } from "../components/AuthLayout";
import { AuthCard } from "../components/AuthCard";

import { AppButton } from "@/components/common/app-button";
import { InfoAlert } from "@/components/common/info-alert";

export function PasswordUpdatedPage() {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <AuthCard
        title="Mot de passe modifié"
        description="Votre nouveau mot de passe a été enregistré avec succès."
      >
        <div className="mb-5 flex justify-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-[#E8F5EF] text-[#285740]">
            <CheckCircle2 size={30} />
          </div>
        </div>

        <InfoAlert
          type="success"
          description={
            <>
              <strong>Modification réussie.</strong>
              <br />
              Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.
            </>
          }
          className="mb-5 rounded-lg px-3 py-3 text-xs"
        />

        <AppButton
          type="button"
          variant="primary"
          label="Se connecter"
          onClick={() => navigate("/auth/sign-in")}
          className="h-11 w-full justify-center text-sm"
        />
      </AuthCard>
    </AuthLayout>
  );
}
