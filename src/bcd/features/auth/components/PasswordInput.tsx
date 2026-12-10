
import { ChangeEvent, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { InputField } from "@/components/common/input-field";

interface PasswordInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
}

export function PasswordInput({
  label,
  value,
  onChange,
  placeholder = "Saisissez votre mot de passe",
  error,
  required = true,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <InputField
        label={label}
        type={visible ? "text" : "password"}
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
  onChange(event.target.value)
}
        placeholder={placeholder}
        required={required}
        error={error}
        className="h-11 pr-11 text-sm"
      />

      <button
        type="button"
        aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
        onClick={() => setVisible((current) => !current)}
        className="absolute right-3 top-[39px] text-[#98A2B3] hover:text-[#202A44]"
      >
        {visible ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </div>
  );
}
