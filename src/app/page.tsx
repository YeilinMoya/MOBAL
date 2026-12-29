import { ContactSection } from '@/features/contacto/components/contact-section'
import { BuilderSection, PlanProvider } from '@/features/cotizador'
import { Hero } from '@/features/inicio/components/hero'
import { Manifesto } from '@/features/inicio/components/manifesto'
import { Ticker } from '@/features/inicio/components/ticker'
import { ProcessSection } from '@/features/proceso/components/process-section'
import { ProjectsSection } from '@/features/proyectos'
import { ServicesSection } from '@/features/servicios/components/services-section'
import { SiteFooter } from '@/shared/layout/site-footer'
import { SiteHeader } from '@/shared/layout/site-header'
import { WhatsAppFloat } from '@/shared/layout/whatsapp-float'

export default function Page() {
  return (
    <PlanProvider>
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main id="contenido" className="pt-16">
          <Hero />
          <Ticker />
          <Manifesto />
          <ServicesSection />
          <BuilderSection />
          <ProjectsSection />
          <ProcessSection />
          <ContactSection />
        </main>
        <SiteFooter />
        <WhatsAppFloat />
      </div>
    </PlanProvider>
  )
}
