
import { List, Target, Users } from "lucide-react";

import {
  HistorySection,
  type HistoryItem,
} from "@/components/common/history-section";

import { eventRegistrationQuestions } from "../data/event-registration-questions.data";

import type { EventRegistrationQuestion } from "../types/events.types";

interface EventRegistrationQuestionsSectionProps {
  onEditQuestion?: (question: EventRegistrationQuestion) => void;
}

export function EventRegistrationQuestionsSection({
  onEditQuestion,
}: EventRegistrationQuestionsSectionProps) {
  const questions = eventRegistrationQuestions.map((question) => ({
    id: question.id,
    title: question.title,
    description: question.description,
    icon:
      question.icon === "target" ? (
        <Target size={19} />
      ) : (
        <Users size={19} />
      ),
  }));

  return (
    <HistorySection
      title="Questions posées à l’inscription"
      icon={<List size={23} />}
      history={questions}
      onEditItem={(item: HistoryItem) => {
        const question = eventRegistrationQuestions.find(
          (question) => question.id === item.id
        );

        if (question) {
          onEditQuestion?.(question);
        }
      }}
    />
  );
}
