import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
  raised = false,
}: {
  children: ReactNode;
  className?: string;
  raised?: boolean;
}) {
  return (
    <article
      className={cn(
        "rounded-[3px] border border-line p-6 md:p-7",
        raised ? "bg-paper-raised" : "bg-paper",
        className,
      )}
    >
      {children}
    </article>
  );
}
