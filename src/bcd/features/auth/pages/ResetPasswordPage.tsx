
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { AuthLayout } from "../components/AuthLayout";
import { AuthCard } from "../components/AuthCard";
import { PasswordInput } from "../components/PasswordInput";

import { AppButton } from "@/components/common/app-button";
import { InfoAlert } from "@/components/common/info-alert";
import { Link } from "../../../../components/common/link";

export function ResetPasswordPage() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les deux mots de passe ne correspondent pas.");
      return;
    }

    // TODO : envoyer le nouveau mot de passe et le token à l'API.
    navigate("/auth/password-updated");
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Réinitialisation du mot de passe"
        description="Choisissez un nouveau mot de passe pour votre espace de gestion UTSS."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <InfoAlert
              type="danger"
              description={error}
              className="rounded-lg px-3 py-3 text-xs"
            />
          )}

          <PasswordInput
            label="Nouveau mot de passe"
            value={password}
            onChange={setPassword}
          />

          <PasswordInput
            label="Confirmer le nouveau mot de passe"
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Confirmez votre mot de passe"
          />

          <div className="rounded-lg bg-[#E8F5EF] p-3 text-xs text-[#285740]">
            <p className="mb-2 font-semibold">
              Exemple de règles à respecter :
            </p>
            <ul className="list-inside list-disc space-y-1">
              <li>12 caractères minimum</li>
              <li>Une majuscule et une minuscule</li>
              <li>Un chiffre et un caractère spécial</li>
            </ul>
          </div>

          <AppButton
            type="submit"
            variant="primary"
            label="Enregistrer"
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
