"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { CmsBundle } from "@/lib/cms-types";

const CmsContext = createContext<CmsBundle | null>(null);

export function CmsProvider({
  data,
  children,
}: {
  data: CmsBundle;
  children: ReactNode;
}) {
  return <CmsContext.Provider value={data}>{children}</CmsContext.Provider>;
}

export function useCms(): CmsBundle {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error("useCms must be used inside CmsProvider");
  }
  return ctx;
}
