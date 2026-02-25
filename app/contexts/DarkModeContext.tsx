"use client"

import type React from "react"
import { createContext, useContext, useEffect } from "react"

type DarkModeContextType = {
  darkMode: boolean
}

const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined)

export const DarkModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    document.documentElement.classList.add("dark")
  }, [])

  return <DarkModeContext.Provider value={{ darkMode: true }}>{children}</DarkModeContext.Provider>
}

export const useDarkMode = () => {
  const context = useContext(DarkModeContext)
  if (context === undefined) {
    throw new Error("useDarkMode must be used within a DarkModeProvider")
  }
  return context
}
