import {
  BookOpen,
  Calendar,
  FileText,
  Image,
  Megaphone,
  Package,
  Printer,
  Sparkles,
  SwatchBook
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { serviceItems } from "../data/content";

const iconMap = {
  bookOpen: BookOpen,
  calendar: Calendar,
  fileText: FileText,
  image: Image,
  megaphone: Megaphone,
  package: Package,
  printer: Printer,
  sparkles: Sparkles,
  swatchBook: SwatchBook
};

function ServicesSection() {
  return (
    <section id="services" className="section section-soft">
      <div className="container">
        <SectionHeader
          eyebrow="Services"
          title="A premium print catalog for every business and celebration need."
          description="From utility documents to design-led presentation pieces, we produce high-quality print deliverables with refined detail, robust consistency, and elegant finishing."
          align="center"
        />

        <div className="services-grid">
          {serviceItems.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal className="service-card" key={service.title} delay={index * 0.05}>
                <div className="service-icon">{Icon ? <Icon size={22} /> : null}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="tag-row">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
