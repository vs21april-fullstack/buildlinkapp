import { Navbar } from "@/components/marketing/navbar";
import { Hero } from "@/components/marketing/hero";
import { Features } from "@/components/marketing/features";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Stats } from "@/components/marketing/stats";
import { Opportunity } from "@/components/marketing/opportunity";
import { Trades } from "@/components/marketing/trades";
import { Pricing } from "@/components/marketing/pricing";
import { Trust } from "@/components/marketing/trust";
import { CallToAction } from "@/components/marketing/cta";
import { Footer } from "@/components/marketing/footer";
import { Testimonials } from "@/components/marketing/testimonials";
import { Chatbot } from "@/components/marketing/chatbot";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <Stats />
        <Opportunity />
        <Trades />
        <Pricing />
        <Trust />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
            <Chatbot/> 

    </>
  );
}
