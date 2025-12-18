// import Image from "next/image";
"use client";
import ContactSection from "@/components/contact";
import AboutSection from "@/components/HomePageComponents/AboutSection";
import DegreeSection from "@/components/HomePageComponents/degreesection";
import HomeSlider from "@/components/HomePageComponents/slider";
import Footer from "@/components/PartialComponents/footer";
import Header from "@/components/PartialComponents/header";

export default function Home() {
  return (
    <>
      <Header />
      <HomeSlider/>
      <AboutSection/>
      <DegreeSection/>
      <ContactSection/>
      <Footer />
    </>
  );
}
