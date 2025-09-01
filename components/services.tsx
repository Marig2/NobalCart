import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Leaf, ClipboardCheck } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: CheckCircle,
      title: "On-Site 2nd & 3rd Party Audits",
      description: "Tailored, trusted, and globally recognized auditing solutions.",
      content:
        "At NobleCert, we specialize in delivering independent 2nd and 3rd Party audits, conducted on-site or remotely to assess food safety, quality, traceability, supplier compliance & ethical sourcing, system readiness for international certifications, and regulatory conformance.",
      standards: [
        "GFSI",
        "FSSC 22000",
        "ISO 22000",
        "BRCGS",
        "IFS",
        "HACCP",
        "ISO 9001",
        "ISO 14001",
        "ISO 45001",
        "ISO 50001",
      ],
      benefits: [
        "Identify risks and non-conformities before certification",
        "Validate internal systems and vendor performance",
        "Support brand protection and regulatory readiness",
        "Maintain compliance across complex global supply chains",
      ],
    },
    {
      icon: Leaf,
      title: "Sustainability & Ethical Compliance Audits",
      description: "Prove your commitment to people, planet, and responsible sourcing.",
      content:
        "NobleCert offers comprehensive assessments to help you meet and exceed sustainability, ESG, and ethical sourcing goals.",
      standards: ["SMETA", "SA8000", "Rainforest Alliance", "Carbon Footprint", "ESG Assessments"],
      benefits: [
        "Support sustainability disclosures and ESG reports",
        "Strengthen ethical supply chain validation",
        "Gain competitive advantage in responsible sourcing",
        "Enhance brand image and stakeholder trust",
      ],
    },
    {
      icon: ClipboardCheck,
      title: "Gap Assessments & Certification Readiness Audits",
      description: "Audit before the audit — and pass with confidence.",
      content:
        "Our pre-certification gap assessments simulate full audits to identify weaknesses, prioritize corrective actions, and prepare your teams for food safety certifications, quality & IMS audits, and ethical sustainability standards.",
      standards: ["ISO 22000", "FSSC", "BRCGS", "ISO 9001", "ISO 14001", "ISO 45001", "SMETA", "SA8000"],
      benefits: [
        "New facilities or suppliers seeking certification",
        "Companies undergoing internal restructuring",
        "Organizations committed to continuous improvement",
      ],
    },
  ]

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            🔍 Our Core Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Comprehensive audit solutions tailored to your industry and compliance needs
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <service.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-balance">{service.title}</CardTitle>
                  </div>
                </div>
                <CardDescription className="text-pretty">{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-sm text-muted-foreground text-pretty">{service.content}</p>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">Standards We Audit Against:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.standards.map((standard, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {standard}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">Benefits:</h4>
                  <ul className="space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-pretty">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
