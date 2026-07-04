"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { BusinessConfig } from "@/lib/types/business";

const BusinessContext = createContext<BusinessConfig | null>(null);

export function BusinessProvider({
  config,
  children,
}: {
  config: BusinessConfig;
  children: ReactNode;
}) {
  return (
    <BusinessContext.Provider value={config}>{children}</BusinessContext.Provider>
  );
}

export function useBusiness(): BusinessConfig {
  const config = useContext(BusinessContext);
  if (!config) {
    throw new Error("useBusiness must be used within BusinessProvider");
  }
  return config;
}
