import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, FileText, ArrowRight } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-accent/5 to-accent/10">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto border-0 shadow-xl">
          <CardContent className="p-12 text-center">
            <div className="mb-8">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance mb-4">
                🚀 Ready to Strengthen Compliance & Sustainability?
              </h2>
              <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                From food safety to sustainability and ethical audits—NobleCert is your trusted partner for global audit
                excellence.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground group">
                <Phone className="mr-2 h-5 w-5" />
                Schedule a Free Consultation
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="group bg-transparent">
                <FileText className="mr-2 h-5 w-5" />
                Request an Audit Proposal
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Contact us at{" "}
                <a href="mailto:operations@noblecert.co.uk" className="text-accent hover:underline">
                  operations@noblecert.co.uk
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
