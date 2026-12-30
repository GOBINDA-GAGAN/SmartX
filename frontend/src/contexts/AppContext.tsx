import { createContext, useContext, useState, type ReactNode } from "react";
import { learningItems } from "../data/learningItems";

type AppContextValue = {
  completedIds: string[];
  completedCount: number;
  toggleComplete: (id: string) => void;
};
const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const toggleComplete = (id: string) => setCompletedIds((current) =>
    current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
  );
  const completedCount = completedIds.length;
  const items = learningItems.map((item) => ({ ...item, completed: completedIds.includes(item.id) }));
  return <AppContext.Provider value={{ completedIds, completedCount: Math.min(items.length, completedCount), toggleComplete }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
