import type { Metadata } from "next"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import About from "./components/About"
import Facilities from "./components/Facilities"
import SchoolAdvantages from "./components/SchoolAdvantages"
import Contact from "./components/Contact"
import Statistics from "./components/Statistics"
import AnnouncementsDisplay from "./components/GalleryDisplay"
import AdminToggle from "./components/AdminToggle"

export const metadata: Metadata = {
  title: "الصفحة الرئيسية - ثانوية بوراس عبد الرحمان",
  description:
    "اكتشف ثانوية بوراس عبد الرحمان، مؤسسة تعليمية رائدة في قسنطينة. تعرف على برامجنا الأكاديمية، مرافقنا الحديثة، وفرص التعلم الفريدة التي نقدمها لطلابنا.",
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AnnouncementsDisplay />
        <About />
        <Statistics />
        <Facilities />
        <SchoolAdvantages />
        <Contact />
      </main>
      <Footer />
      <AdminToggle />
    </>
  )
}
