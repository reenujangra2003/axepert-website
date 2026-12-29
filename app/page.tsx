import Image from "next/image";
import Hero from "./homepage/Hero";
import About from "./homepage/About";
import CoreSegments from "./homepage/CoreSegments";
import StripSection from "./homepage/StripSection";
import Clients from "./homepage/Clients";
import WhyChooseUs from "./homepage/WhyChooseUs";
import Milestones from "./homepage/Milestones";
import CTA from "./homepage/CTA";

export default function Home() {
  return (
   <main>
    <Hero/>
    <About/>
    <CoreSegments/>
    <StripSection/>
    <Clients/>
    <WhyChooseUs/>
    <Milestones/>
    <CTA/>
    
   </main>
  );
}
