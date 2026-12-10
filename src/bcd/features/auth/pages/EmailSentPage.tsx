
import { useLocation } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

import { AuthLayout } from "../components/AuthLayout";
import { AuthCard } from "../components/AuthCard";

import { AppButton } from "@/components/common/app-button";
import { InfoAlert } from "@/components/common/info-alert";
import { Link } from "../../../../components/common/link";

export function EmailSentPage() {
  const location = useLocation();
  const email = location.state?.email as string | undefined;

  return (
    <AuthLayout>
      <AuthCard
        title="Email envoyé"
        description="Consultez votre messagerie pour réinitialiser votre mot de passe."
      >
        <div className="mb-5 flex justify-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-[#E8F5EF] text-[#285740]">
            <CheckCircle2 size={30} />
          </div>
        </div>

        <InfoAlert
          type="info"
          description={
            <>
              <strong>Vérifiez votre boîte de réception.</strong>
              <br />
              {email
                ? `Un lien de réinitialisation a été demandé pour ${email}.`
                : "Consultez votre messagerie pour retrouver le lien de réinitialisation."}
            </>
          }
          className="mb-5 rounded-lg px-3 py-3 text-xs"
        />
          <div className="mt-2 text-right">
              <Link
  to="/auth/sign-in"
  title="Retour à la connexion"
/>
            </div>
      
      </AuthCard>
    </AuthLayout>
  );
}
