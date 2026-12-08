
import { Breadcrumb } from "@/components/common/breadcrumb";

interface EventDetailsBreadcrumbProps {
  eventTitle: string;
}

export function EventDetailsBreadcrumb({
  eventTitle,
}: EventDetailsBreadcrumbProps) {
  const breadcrumbItems = [
    {
      label: "Événements de réseautage",
      href: "/bcd/events/networking",
    },
    {
      label: eventTitle,
    },
  ];

  return (
    <Breadcrumb
      items={breadcrumbItems}
      className="mb-4"
    />
  );
}
