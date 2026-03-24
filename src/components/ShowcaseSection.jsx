import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { showcaseItems } from "../data/content";

function ShowcaseSection() {
  return (
    <section id="showcase" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Print Showcase"
          title="Curated sample directions that reflect premium visual depth."
          description="Explore category-led print concepts that demonstrate rich textures, refined composition, and polished production quality."
          align="center"
        />

        <div className="showcase-grid">
          {showcaseItems.map((item, index) => (
            <Reveal key={item.title} className={`showcase-card tone-${item.tone}`} delay={index * 0.05}>
              <p className="showcase-chip">Sample Concept</p>
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ShowcaseSection;
