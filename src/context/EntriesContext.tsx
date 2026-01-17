import React, { createContext, useContext, useMemo, useState } from 'react';

export type Entry = {
  id: number;
  title: string;
  date: string;
  preview: string;
  moodUri: string;
  favorite?: boolean;
};

type Ctx = {
  entries: Entry[];
  addEntry: (e: Omit<Entry, 'id'>) => void;
  toggleFavorite: (id: number) => void;
  deleteEntry: (id: number) => void;
  getById: (id: string | number) => Entry | undefined;
};

const EntriesContext = createContext<Ctx | null>(null);

export function EntriesProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>([
    { id: 1, title: 'Ahmad', date: '2025-10-06', preview: 'Cowok keren, suka olahraga…', moodUri: 'https://picsum.photos/seed/1/300' },
    { id: 2, title: 'Siti',   date: '2025-10-05', preview: 'Cewek cantik, suka musik…',    moodUri: 'https://picsum.photos/seed/2/300' },
  ]);

  const addEntry = (e: Omit<Entry, 'id'>) =>
    setEntries(prev => [{ id: Date.now(), ...e }, ...prev]);

  const toggleFavorite = (id: number) =>
    setEntries(prev => prev.map(it => it.id === id ? { ...it, favorite: !it.favorite } : it));

  const deleteEntry = (id: number) =>
    setEntries(prev => prev.filter(it => it.id !== id));

  const getById = (id: string | number) => {
    const n = Number(id);
    return entries.find(e => e.id === n);
  };

  const value = useMemo(() => ({ entries, addEntry, toggleFavorite, deleteEntry, getById }), [entries]);
  return <EntriesContext.Provider value={value}>{children}</EntriesContext.Provider>;
}

export function useEntries() {
  const ctx = useContext(EntriesContext);
  if (!ctx) throw new Error('useEntries must be inside EntriesProvider');
  return ctx;
}
