"use client"

import type React from "react"

const menuItems = [
  { name: "الرئيسية", href: "/" },
  { name: "عن الثانوية", href: "#about", extraSpace: true },
  { name: "المرافق", href: "#facilities", isScrollTo: true },
  {
    name: "الفروض والتمارين",
    href: "https://ahcenbourfaatask.vercel.app/",
    isExternal: true,
  },
  { name: "اتصل بنا", href: "#contact" },
]

interface NavigationProps {
  isScrolled?: boolean
}

export default function Navigation({ isScrolled = false }: NavigationProps) {
  const scrollToFacilities = (e: React.MouseEvent) => {
    e.preventDefault()
    const facilitiesSection = document.getElementById("facilities")
    if (facilitiesSection) {
      facilitiesSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="hidden md:block">
      <ul className="flex gap-8">
        {menuItems.map((item) => (
          <li key={item.name} className={`relative ${item.extraSpace ? "ml-4" : ""}`}>
            <a
              href={item.href}
              className={`text-sm font-medium transition-colors duration-300 relative group ${
                isScrolled 
                  ? "text-gray-700 hover:text-blue-600" 
                  : "text-white hover:text-blue-200"
              }`}
              onClick={item.isScrollTo ? scrollToFacilities : undefined}
              {...(item.isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {item.name}
              <span className={`absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300 ${
                isScrolled ? "bg-blue-600" : "bg-blue-300"
              }`} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
