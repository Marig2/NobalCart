import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Industries } from "@/components/industries"
import { WhyChooseUs } from "@/components/why-choose-us"
import { FinalCTA } from "@/components/final-cta"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Industries />
        <WhyChooseUs />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
