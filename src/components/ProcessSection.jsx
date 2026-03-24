import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { processSteps } from "../data/content";

function ProcessSection() {
  return (
    <section id="process" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Process"
          title="A smooth, transparent workflow from idea to final print."
          description="Our process keeps communication clear, quality controlled, and delivery predictable for every order size."
          align="center"
        />

        <div className="process-grid">
          {processSteps.map((item, index) => (
            <Reveal className="process-card" key={item.step} delay={index * 0.08}>
              <span className="step-number">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
