
import type { ReactNode } from "react";

interface ConfirmationInfoItem {
  icon: ReactNode;
  text: string;
}

interface ConfirmationInfoListProps {
  title: string;
  items: ConfirmationInfoItem[];
}

export function ConfirmationInfoList({
  title,
  items,
}: ConfirmationInfoListProps) {
  return (
    <div className="space-y-3">
      <p className="text-base text-[#596579]">
        {title}
      </p>

      <ul className="space-y-3 pl-6">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-3"
          >
            <span className="mt-1 shrink-0 text-[#667085]">
              {item.icon}
            </span>

            <span className="text-base leading-6 text-[#596579]">
              {item.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
