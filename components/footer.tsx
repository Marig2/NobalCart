import { Shield, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-6 w-6" />
              <span className="text-lg font-bold">NobleCert</span>
            </div>
            <p className="text-sm text-primary-foreground/80 text-pretty">
              Your global partner in compliance, quality & sustainability audits.
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <Mail className="h-4 w-4" />
              <a href="mailto:operations@noblecert.co.uk" className="hover:underline">
                operations@noblecert.co.uk
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#services" className="hover:text-primary-foreground transition-colors">
                  2nd & 3rd Party Audits
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-foreground transition-colors">
                  Sustainability Audits
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-foreground transition-colors">
                  Gap Assessments
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-foreground transition-colors">
                  Certification Readiness
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Standards</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>ISO 9001, 14001, 45001</li>
              <li>FSSC 22000, BRCGS, IFS</li>
              <li>SMETA, SA8000</li>
              <li>GFSI, HACCP</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Industries</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Food & Beverage</li>
              <li>Automotive</li>
              <li>Aerospace & Defense</li>
              <li>Construction</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-sm text-primary-foreground/60">
            © 2024 NobleCert. All rights reserved. | Global audit excellence across industries.
          </p>
        </div>
      </div>
    </footer>
  )
}
