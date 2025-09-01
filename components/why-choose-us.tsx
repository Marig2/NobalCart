import { Card, CardContent } from "@/components/ui/card"
import { Globe, ClipboardList, Eye, Zap, Shield } from "lucide-react"

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Globe,
      title: "Global network of certified auditors & technical experts",
      description: "Access to worldwide expertise and local knowledge",
    },
    {
      icon: ClipboardList,
      title: "Tailored audit programs aligned with your sector & standards",
      description: "Customized approaches for your specific industry needs",
    },
    {
      icon: Eye,
      title: "Comprehensive insights with actionable recommendations",
      description: "Detailed reports that drive meaningful improvements",
    },
    {
      icon: Zap,
      title: "Fast reporting with corrective action tracking",
      description: "Quick turnaround times with ongoing support",
    },
    {
      icon: Shield,
      title: "Confidential, impartial, and client-focused service model",
      description: "Trusted partnership built on integrity and professionalism",
    },
  ]

  return (
    <section id="why-us" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            ⭐ Why Choose NobleCert?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Integrity, Insight, and International Expertise
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors flex-shrink-0">
                    <reason.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2 text-balance leading-tight">{reason.title}</h3>
                    <p className="text-sm text-muted-foreground text-pretty">{reason.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
