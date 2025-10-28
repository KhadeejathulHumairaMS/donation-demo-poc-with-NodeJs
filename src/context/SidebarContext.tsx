'use client';
import { createContext, useContext, useEffect, useState } from "react";

const SidebarContext = createContext({
  isOpen: false,
  setIsOpen: (open: boolean) => {},
});

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  // Read from localStorage on mount
  // This will set the initial state based on localStorage
  useEffect(() => {
    const stored = localStorage.getItem("sidebarOpen");
    if (stored === "true") setIsOpen(true);
  }, []);

  // Write to localStorage on change
  // This will update localStorage whenever isOpen changes
  useEffect(() => {
    localStorage.setItem("sidebarOpen", isOpen ? "true" : "false");
  }, [isOpen]);

  return (
    <SidebarContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return useContext(SidebarContext);
}