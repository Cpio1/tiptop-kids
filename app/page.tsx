import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { GroupsFood } from "@/components/GroupsFood";
import { Activities } from "@/components/Activities";
import { DailyLife } from "@/components/DailyLife";
import { Parents } from "@/components/Parents";
import { Documents } from "@/components/Documents";
import { Contacts } from "@/components/Contacts";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <GroupsFood />
        <Activities />
        <DailyLife />
        <Parents />
        <Documents />
        <Contacts />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
