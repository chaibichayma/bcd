
import { Breadcrumb } from "@/components/common/breadcrumb";

interface EventDetailsBreadcrumbProps {
  eventTitle: string;
}

export function EventDetailsBreadcrumb({
  eventTitle,
}: EventDetailsBreadcrumbProps) {
  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden">
      <Breadcrumb
        items={[
          {
            label: "Événements de réseautage",
            href: "/bcd/events/networking",
          },
          {
            label: eventTitle,
          },
        ]}
        className="mb-4 flex w-full min-w-0 flex-col items-start gap-2 text-sm md:flex-row md:flex-wrap md:items-center md:gap-3 [&_*]:break-words"
      />
    </div>
  );
}
