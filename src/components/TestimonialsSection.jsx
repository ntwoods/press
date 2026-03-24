import { Quote, Star } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { testimonials } from "../data/content";

function TestimonialsSection() {
  return (
    <section className="section section-soft">
      <div className="container">
        <SectionHeader
          eyebrow="Client Voices"
          title="Trusted by families, local brands, and growing businesses."
          description="Consistent quality and thoughtful service have made us a dependable print partner across diverse needs."
          align="center"
        />

        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <Reveal className="testimonial-card" delay={index * 0.08} key={item.author}>
              <div className="testimonial-meta">
                <Quote size={20} />
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={14} />
                  ))}
                </div>
              </div>
              <p>{item.quote}</p>
              <div>
                <h4>{item.author}</h4>
                <small>{item.role}</small>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
