import { Button } from "@/components/ui/button"
import { Shield, Phone, CheckCircle, Globe, Award } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-16 sm:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          {/* Badges */}
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            <div className="flex items-center space-x-2 rounded-full bg-accent/10 px-4 py-2">
              <Globe className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium text-accent">Global Network</span>
            </div>
            <div className="flex items-center space-x-2 rounded-full bg-accent/10 px-4 py-2">
              <Award className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium text-accent">Certified Experts</span>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground text-balance">
            Your Global Partner in{" "}
            <span className="text-accent">Compliance, Quality & Sustainability</span> Audits
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg lg:text-xl leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            NobleCert delivers tailored 2nd & 3rd party on-site audits, integrated management system (IMS) assessments,
            and sustainability compliance services across industries.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto">
              <Shield className="mr-2 h-5 w-5" />
              Book an Audit
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <Phone className="mr-2 h-5 w-5" />
              Talk to Our Experts
            </Button>
          </div>

          {/* Features */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            <div className="flex flex-col items-center px-4">
              <CheckCircle className="h-10 w-10 text-accent mb-3" />
              <h3 className="font-semibold text-lg sm:text-xl text-foreground">ISO Certified</h3>
              <p className="text-sm sm:text-base text-muted-foreground">GFSI, FSSC 22000, ISO standards</p>
            </div>
            <div className="flex flex-col items-center px-4">
              <Globe className="h-10 w-10 text-accent mb-3" />
              <h3 className="font-semibold text-lg sm:text-xl text-foreground">Global Reach</h3>
              <p className="text-sm sm:text-base text-muted-foreground">Worldwide audit network</p>
            </div>
            <div className="flex flex-col items-center px-4">
              <Award className="h-10 w-10 text-accent mb-3" />
              <h3 className="font-semibold text-lg sm:text-xl text-foreground">Expert Team</h3>
              <p className="text-sm sm:text-base text-muted-foreground">Certified auditors & specialists</p>
            </div>
          </div>
        </div>
      </div>

      {/* Background Accent */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.accent/10),transparent)]" />
    </section>
  )
}
