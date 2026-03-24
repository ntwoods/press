import { BadgeCheck, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { businessInfo } from "../data/content";

function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <SectionHeader
          eyebrow="About The Studio"
          title="Where premium print craftsmanship meets modern visual storytelling."
          description="At Poonam Printing Press, each project is treated as a presentation of your identity. We blend design sensitivity, technical print precision, and finishing discipline to deliver results that look premium, feel premium, and perform with confidence."
        />

        <Reveal className="about-card" delay={0.1}>
          <div className="about-card-top">
            <Sparkles size={18} />
            <span>Trusted Print Partner</span>
          </div>
          <h3>{businessInfo.proprietor}</h3>
          <p>
            Proprietor of {businessInfo.brand}, known for detail-driven execution, aesthetic
            quality, and a service-first approach for every client.
          </p>
          <a href={`tel:+${businessInfo.mobileRaw}`} className="contact-pill">
            <BadgeCheck size={16} />
            {businessInfo.mobileDisplay}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export default AboutSection;
