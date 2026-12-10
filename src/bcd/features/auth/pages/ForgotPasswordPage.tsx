
import { ChangeEvent, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { AuthLayout } from "../components/AuthLayout";
import { AuthCard } from "../components/AuthCard";

import { InputField } from "@/components/common/input-field";
import { AppButton } from "@/components/common/app-button";
import { Link } from "../../../../components/common/link";

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      // TODO : appeler l'API d'envoi du lien de réinitialisation.
      navigate("/auth/email-sent", { state: { email } });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Mot de passe oublié"
        description="Saisissez l'adresse email associée à votre compte pour recevoir un lien de réinitialisation."
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <InputField
            label="Email"
            type="email"
            value={email}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
  setEmail(event.target.value)
}
            placeholder="Saisissez votre adresse email"
            required
            className="h-11 text-sm"
          />

          <AppButton
            type="submit"
            variant="primary"
            label={isLoading ? "Envoi en cours..." : "Envoyer le lien"}
            disabled={isLoading}
            className="h-11 w-full justify-center text-sm"
          />

          <div className="text-center">

            <Link
  to="/auth/sign-in"
  title="Retour à la connexion"
/>
            
          </div>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
