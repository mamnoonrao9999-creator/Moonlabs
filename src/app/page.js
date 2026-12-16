import EditPasses from "@/components/EditPasses";
import Ending from "@/components/Ending";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Nav from "@/components/Nav";
import Screens from "@/components/Screens";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <EditPasses />
        <Screens />
        <Work />
        <HowItWorks />
        <Ending />
      </main>
    </>
  );
}
