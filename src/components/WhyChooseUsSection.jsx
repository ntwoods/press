import { PenTool, ShieldCheck, Target, Truck } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { trustPoints } from "../data/content";

const trustIconMap = {
  penTool: PenTool,
  shieldCheck: ShieldCheck,
  target: Target,
  truck: Truck
};

function WhyChooseUsSection() {
  return (
    <section className="section section-soft">
      <div className="container">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Built on quality discipline, design intelligence, and reliable service."
          description="We do not just print. We shape visual impact through paper, ink, finish, and execution standards that elevate your brand and communication."
          align="center"
        />

        <div className="trust-grid">
          {trustPoints.map((point, index) => {
            const Icon = trustIconMap[point.icon];
            return (
              <Reveal className="trust-card" delay={index * 0.06} key={point.title}>
                <div className="trust-icon">{Icon ? <Icon size={20} /> : null}</div>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
