import { Amenities } from "@/components/Amenities";
import { DemoRibbon } from "@/components/DemoRibbon";
import { Enquire } from "@/components/Enquire";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { House } from "@/components/House";
import { Location } from "@/components/Location";
import { Rates } from "@/components/Rates";
import { Reviews } from "@/components/Reviews";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Suites } from "@/components/Suites";
import { StructuredData } from "@/components/StructuredData";

export default function Home() {
  return (
    <>
      <StructuredData />
      <SiteHeader />
      <main>
        <Hero />
        <House />
        <Suites />
        <Amenities />
        <Gallery />
        <Location />
        <Rates />
        <Reviews />
        <Faq />
        <Enquire />
      </main>
      <SiteFooter />
      <DemoRibbon />
    </>
  );
}
