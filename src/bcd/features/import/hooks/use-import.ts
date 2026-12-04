
import { useMemo, useState } from "react";

import { initialImportRows, initialImportSummary } from "../data/import.data";

import type {
  ActivationEmail,
  ImportAccountType,
  ImportRow,
  ImportStep,
} from "../types/import.types";

export function useImport() {
  const [currentStep, setCurrentStep] = useState<ImportStep>(1);

  const [file, setFile] = useState<File | null>(null);

  const [accountType, setAccountType] =
    useState<ImportAccountType>("structures");

  const [activationEmail, setActivationEmail] =
    useState<ActivationEmail>("each");

  const [rows] = useState<ImportRow[]>(initialImportRows);

  const [showErrorsOnly, setShowErrorsOnly] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const [imported, setImported] = useState(false);

  const summary = initialImportSummary;

  const filteredRows = useMemo(() => {
    if (!showErrorsOnly) return rows;

    return rows.filter((row) => row.status === "error");
  }, [rows, showErrorsOnly]);

  const handleNextStep = () => {
    if (currentStep === 1 && !file) return;

    setHasError(false);

    if (currentStep < 3) {
      setCurrentStep((previous) => (previous + 1) as ImportStep);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((previous) => (previous - 1) as ImportStep);
    }
  };

  const handleImport = () => {
    setIsLoading(true);
    setHasError(false);

    // Simulation de confirmation en attendant le branchement API.
    setImported(true);
    setIsLoading(false);
    setCurrentStep(3);
  };

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(false);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setFile(null);
    setShowErrorsOnly(false);
    setImported(false);
    setHasError(false);
  };

  const handleAccountTypeChange = (value: string) => {
  setAccountType(value as ImportAccountType);
};

const handleActivationEmailChange = (value: string) => {
  setActivationEmail(value as ActivationEmail);
};

  const readyLabel =
    accountType === "persons" ? "personnes" : "structures";

  return {
    currentStep,
    file,
    setFile,
    accountType,
    activationEmail,
    handleAccountTypeChange,
    handleActivationEmailChange,
    summary,
    rows: filteredRows,
    showErrorsOnly,
    setShowErrorsOnly,
    handleNextStep,
    handlePreviousStep,
    handleImport,
    handleRetry,
    handleReset,
    isLoading,
    hasError,
    imported,
    readyLabel,
  };
}
