import AboutText from '@/components/sections/about/AboutText';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTabbedAccordion from '@/components/sections/faq/FaqTabbedAccordion';
import FeaturesBento from '@/components/sections/features/FeaturesBento';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricsSimpleCards from '@/components/sections/metrics/MetricsSimpleCards';
import { Clock, Star, User, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboard
      tag="KI-Powered Business Automation"
      title="Maximieren Sie Ihre Performance mit KI"
      description="Novastream.ai entwickelt maßgeschneiderte KI-Agenten, die Ihren Vertrieb und Kundenservice vollautomatisch auf ein neues Level heben. Qualifizieren Sie Leads rund um die Uhr und entlasten Sie Ihr Team."
      primaryButton={{
        text: "Kostenloses Erstgespräch buchen",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Mehr erfahren",
        href: "#about",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/woman-engaging-with-intelligent-ai-chatbot-complete-work-related-tasks_482257-120931.jpg?_wi=1"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutText
      title="KI-Agenten, die wirklich arbeiten – während Sie wachsen"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesBento
      tag="Warum Novastream.ai?"
      title="Ihre Vorteile im Überblick"
      description="Effizienz durch Automatisierung und nahtlose Integration."
      features={[
        {
          title: "24/7 Lead-Qualifizierung",
          description: "Ihr KI-Agent beantwortet Anfragen in Echtzeit und qualifiziert Leads automatisch.",
          bentoComponent: "info-card-marquee",
          infoCards: [
            {
              icon: Zap,
              label: "Reaktionszeit",
              value: "< 1s",
            },
            {
              icon: Clock,
              label: "Verfügbarkeit",
              value: "24/7",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-company-employees-handling-financial-planning_482257-128572.jpg",
          imageAlt: "crm software connection lines",
        },
        {
          title: "Nahtlose CRM-Integration",
          description: "Synchronisierung Ihrer Daten mit HubSpot, Salesforce oder Pipedrive ohne manuellen Aufwand.",
          bentoComponent: "media-stack",
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/woman-engaging-with-intelligent-ai-chatbot-complete-work-related-tasks_482257-120931.jpg?_wi=2",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/customer-relationship-management-concept_23-2150038414.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/cyberpunk-illustration-with-neon-colors-futuristic-technology_23-2151672069.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/factory-managers-look-schematics-planning-facility-upgrades-using-laptop_482257-126506.jpg?_wi=1",
          imageAlt: "crm software connection lines",
        },
        {
          title: "Entlastung für Ihr Team",
          description: "Übergeben Sie nur echte Chancen an Ihre Vertriebsprofis.",
          bentoComponent: "chat-marquee",
          aiIcon: Star,
          userIcon: User,
          exchanges: [
            {
              userMessage: "Anfrage",
              aiResponse: "Qualifiziert",
            },
          ],
          placeholder: "...",
          imageSrc: "http://img.b2bpic.net/free-vector/artificial-intelligence-icons-set_1284-12193.jpg?_wi=1",
          imageAlt: "crm software connection lines",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="how-it-works" data-section="how-it-works">
    <SectionErrorBoundary name="how-it-works">
          <FeaturesImageBento
      tag="So funktioniert's"
      title="In drei einfachen Schritten"
      description="Ihr Weg zum KI-Agenten."
      items={[
        {
          title: "1. Analyse",
          description: "Wir analysieren Ihre Prozesse und Potenziale.",
          imageSrc: "http://img.b2bpic.net/free-vector/artificial-intelligence-icons-set_1284-12193.jpg?_wi=2",
        },
        {
          title: "2. Implementierung",
          description: "Wir entwickeln und trainieren Ihren Agenten.",
          imageSrc: "http://img.b2bpic.net/free-photo/geometric-abstract-background-technology-concept-connecting-dots-design_53876-160193.jpg",
        },
        {
          title: "3. Skalierung",
          description: "Ihr Agent geht live und wird optimiert.",
          imageSrc: "http://img.b2bpic.net/free-photo/factory-managers-look-schematics-planning-facility-upgrades-using-laptop_482257-126506.jpg?_wi=2",
        },
        {
          title: "Support",
          description: "Kontinuierliche Verbesserung.",
          imageSrc: "http://img.b2bpic.net/free-photo/technological-futuristic-holograms-logistics-means-transport_23-2151663008.jpg",
        },
        {
          title: "Monitoring",
          description: "Performance-Tracking.",
          imageSrc: "http://img.b2bpic.net/free-vector/technical-support-illustration_24908-61534.jpg",
        },
        {
          title: "Training",
          description: "Branchenspezifisches Lernen.",
          imageSrc: "http://img.b2bpic.net/free-photo/geometric-abstract-background-technology-concept-connecting-dots-design_53876-160241.jpg",
        },
        {
          title: "Wachstum",
          description: "Fokus auf Vertriebserfolg.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-office-desk-with-laptop-growth-chart_23-2148780623.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsSimpleCards
      tag="Ergebnisse"
      title="Unsere Versprechen"
      description="Erfolg messbar machen."
      metrics={[
        {
          value: "14 Tage",
          description: "Testphase",
        },
        {
          value: "100%",
          description: "Geld-zurück-Garantie",
        },
        {
          value: "30 Min",
          description: "Dauer Potenzialanalyse",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTabbedAccordion
      tag="Fragen"
      title="Häufige Fragen"
      description="Wir beantworten Ihre Bedenken."
      categories={[
        {
          name: "Allgemein",
          items: [
            {
              question: "Ist die KI sicher?",
              answer: "Ja, wir achten auf höchste Standards.",
            },
            {
              question: "Welche CRM Systeme?",
              answer: "HubSpot, Salesforce, Pipedrive und viele mehr.",
            },
          ],
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Jetzt starten"
      text="Vereinbaren Sie jetzt Ihre kostenlose Potenzialanalyse und entdecken Sie, wie KI-Agenten Ihr Business transformieren können."
      primaryButton={{
        text: "Jetzt Potenzialanalyse sichern",
        href: "#",
      }}
      secondaryButton={{
        text: "Mehr erfahren",
        href: "#",
      }}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
