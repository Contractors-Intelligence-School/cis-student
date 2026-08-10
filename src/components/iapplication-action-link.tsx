import type { ReactNode } from "react";

import type { IApplicationAction } from "@/lib/iapplication/types";

export function IApplicationActionLink({
  action,
  children = "Continue in AI Forms",
  className,
}: {
  action: IApplicationAction | null | undefined;
  children?: ReactNode;
  className?: string;
}) {
  const url = action?.owner === "STUDENT" ? action.url?.trim() : null;
  if (!url) return null;

  return (
    <a className={className} href={url}>
      {children}
    </a>
  );
}
