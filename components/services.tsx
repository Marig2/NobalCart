import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Leaf, ClipboardCheck } from "lucide-react"

export function Services() {
  const services = [
    {
      image: '/image1.jfif',
      title: "Compliance Audits 2nd & 3rd Party",
      description: "Tailored, trusted, and globally recognized auditing solutions.",
      content:
        "At NobleCert, we specialize in delivering independent 2nd and 3rd Party audits...",      
      standards: ["GFSI", "FSSC 22000", "ISO 22000", "BRCGS", "IFS", "HACCP", "ISO 9001"],
      benefits: ["Identify risks before certification", "Validate systems", "Support brand protection"],
    },
    {
      image: '/audit2.jfif',
      title: "Sustainability & Ethical Compliance Audits",
      description: "Prove your commitment to people, planet, and responsible sourcing.",
      content: "NobleCert offers comprehensive assessments to help you meet sustainability goals.",
      standards: ["SMETA", "SA8000", "Rainforest Alliance", "Carbon Footprint"],
      benefits: ["Support ESG reports", "Strengthen supply chain", "Enhance brand image"],
    },
    {
      image: '/imge3.jfif',
      title: "Gap Assessments & Certification Readiness Audits",
      description: "Audit before the audit — and pass with confidence.",
      content: "Our pre-certification gap assessments simulate full audits to prepare your teams.",
      standards: ["ISO 22000", "FSSC", "BRCGS", "ISO 9001", "SMETA"],
      benefits: ["New facilities certification", "Internal restructuring", "Continuous improvement"],
    },
  ]

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold sm:text-4xl">🔍 Our Core Services</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive audit solutions tailored to your industry and compliance needs
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card
              key={index}
              className="h-full hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              {/* 👇 Image Banner */}
              <div className="relative w-full h-48">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <p className="text-sm text-muted-foreground">{service.content}</p>

                <div>
                  <h4 className="font-semibold mb-3">Standards We Audit Against:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.standards.map((standard, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {standard}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Benefits:</h4>
                  <ul className="space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-accent mt-0.5" />
                        <span>{benefit}</span>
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
