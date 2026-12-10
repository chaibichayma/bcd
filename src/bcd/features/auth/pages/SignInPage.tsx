
import { ChangeEvent, useState } from "react";
import { useNavigate } from "react-router-dom";

import { AuthLayout } from "../components/AuthLayout";
import { AuthCard } from "../components/AuthCard";
import { PasswordInput } from "../components/PasswordInput";

import { InputField } from "@/components/common/input-field";
import { AppButton } from "@/components/common/app-button";
import { InfoAlert } from "@/components/common/info-alert";
import { Link } from "../../../../components/common/link";

const DEMO_EMAIL = "admin@utss.tn";
const DEMO_PASSWORD = "Admin123456";

export function SignInPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(false);

    if (!email.trim() || !password) {
      setError(true);
      return;
    }

    setIsLoading(true);

    try {
      if (
        email.trim().toLowerCase() === DEMO_EMAIL &&
        password === DEMO_PASSWORD
      ) {
        // Démonstration sans backend
        localStorage.setItem("demo_authenticated", "true");

        navigate("/bcd/dashboard", { replace: true });
      } else {
        setError(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Connexion"
        description="Accédez à votre espace de gestion BCD"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <InfoAlert
              type="danger"
              description={
                <>
                  <strong>Identifiants incorrects</strong>
                  <br />
                  Vérifiez votre email et votre mot de passe, puis réessayez.
                </>
              }
              className="rounded-lg px-3 py-3 text-xs"
            />
          )}

          <InputField
            label="Identifiant / Email"
            type="email"
            value={email}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setEmail(event.target.value)
            }
            placeholder="Saisissez votre adresse email"
            required
            className="h-11 text-sm"
          />

          <div>
            <PasswordInput
              label="Mot de passe"
              value={password}
              onChange={setPassword}
              placeholder="Saisissez votre mot de passe"
            />

            <div className="mt-2 text-right">
              <Link
  to="/auth/forgot-password"
  title="Mot de passe oublié ?"
/>
            </div>
          </div>

          <AppButton
            type="submit"
            variant="primary"
            label={isLoading ? "Connexion..." : "Se connecter"}
            disabled={isLoading}
            className="h-11 w-full justify-center text-sm"
          />

          <div className="rounded-lg bg-gray-50 p-3 text-xs text-gray-500">
            <p className="font-semibold text-gray-700">
              Accès de démonstration
            </p>
            <p>Email : {DEMO_EMAIL}</p>
            <p>Mot de passe : {DEMO_PASSWORD}</p>
          </div>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
