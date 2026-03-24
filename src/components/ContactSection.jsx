import { BadgeCheck, MessageCircle, Phone } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { businessInfo } from "../data/content";

function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="container contact-wrap">
        <SectionHeader
          eyebrow="Contact"
          title="Connect directly for pricing, design support, and order planning."
          description="Fast response, practical guidance, and premium print recommendations tailored to your requirement."
        />

        <Reveal className="contact-card" delay={0.1}>
          <p className="contact-label">Proprietor</p>
          <h3>{businessInfo.proprietor}</h3>
          <a className="contact-line" href={`tel:+${businessInfo.mobileRaw}`}>
            <Phone size={16} />
            {businessInfo.mobileDisplay}
          </a>
          <a className="contact-line" href={`https://wa.me/${businessInfo.mobileRaw}`}>
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
          <p className="contact-note">
            <BadgeCheck size={14} />
            Consultation available for custom quantity, paper quality, finish, and timeline.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactSection;
