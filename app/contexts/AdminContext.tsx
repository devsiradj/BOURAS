"use client"

import React, { createContext, useState, useContext, ReactNode, useEffect } from "react"

interface GalleryImage {
  id: string
  data: string
  uploadedAt: number
}

interface AdminContextType {
  isAdminLoggedIn: boolean
  galleryImages: GalleryImage[]
  login: (username: string, password: string) => boolean
  logout: () => void
  addImage: (imageData: string) => boolean
  deleteImage: (imageId: string) => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([])

  // Load images from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("galleryImages")
    if (stored) {
      try {
        setGalleryImages(JSON.parse(stored))
      } catch (error) {
        console.error("Failed to load images:", error)
      }
    }
  }, [])

  const login = (username: string, password: string): boolean => {
    if (username === "modir" && password === "sisou3369") {
      setIsAdminLoggedIn(true)
      return true
    }
    return false
  }

  const logout = () => {
    setIsAdminLoggedIn(false)
  }

  const addImage = (imageData: string): boolean => {
    if (galleryImages.length >= 5) {
      return false
    }

    const newImage: GalleryImage = {
      id: Date.now().toString(),
      data: imageData,
      uploadedAt: Date.now(),
    }

    const updated = [...galleryImages, newImage]
    setGalleryImages(updated)
    localStorage.setItem("galleryImages", JSON.stringify(updated))
    return true
  }

  const deleteImage = (imageId: string) => {
    const updated = galleryImages.filter((img) => img.id !== imageId)
    setGalleryImages(updated)
    localStorage.setItem("galleryImages", JSON.stringify(updated))
  }

  return (
    <AdminContext.Provider
      value={{
        isAdminLoggedIn,
        galleryImages,
        login,
        logout,
        addImage,
        deleteImage,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error("useAdmin must be used within AdminProvider")
  }
  return context
}
