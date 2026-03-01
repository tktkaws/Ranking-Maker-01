"use client";

import { useReducer } from "react";
import {
  RankingContext,
  rankingReducer,
  initialState,
} from "@/hooks/useRankingStore";

export function RankingProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(rankingReducer, initialState);

  return (
    <RankingContext.Provider value={{ state, dispatch }}>
      {children}
    </RankingContext.Provider>
  );
}
