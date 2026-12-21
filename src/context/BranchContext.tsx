'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { BRANCHES, type Branch, getBranchById } from '@/data/branches';

const STORAGE_KEY = 'rusconbelt_branch_v1';

interface BranchContextValue {
  branch: Branch;
  branches: Branch[];
  setBranchId: (id: string) => void;
}

const BranchContext = createContext<BranchContextValue | null>(null);

export function BranchProvider({ children }: { children: React.ReactNode }) {
  const [branchId, setBranchIdState] = useState<string>('moscow');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && BRANCHES.some((b) => b.id === saved)) {
        setBranchIdState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setBranchId = useCallback((id: string) => {
    if (!BRANCHES.some((b) => b.id === id)) return;
    setBranchIdState(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <BranchContext.Provider value={{ branch: getBranchById(branchId), branches: BRANCHES, setBranchId }}>
      {children}
    </BranchContext.Provider>
  );
}

export function useBranch() {
  const ctx = useContext(BranchContext);
  if (!ctx) throw new Error('useBranch must be used within BranchProvider');
  return ctx;
}
