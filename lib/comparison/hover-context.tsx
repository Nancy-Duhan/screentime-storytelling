'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface HoverContextType {
  hoveredEvidenceId: string | null;
  setHoveredEvidenceId: (evidenceId: string | null) => void;
}

const HoverContext = createContext<HoverContextType | undefined>(undefined);

export function HoverProvider({ children }: { children: ReactNode }) {
  const [hoveredEvidenceId, setHoveredEvidenceId] = useState<string | null>(null);

  return (
    <HoverContext.Provider value={{ hoveredEvidenceId, setHoveredEvidenceId }}>
      {children}
    </HoverContext.Provider>
  );
}

export function useHover() {
  const context = useContext(HoverContext);
  if (!context) throw new Error('useHover must be used within HoverProvider');
  return context;
}
