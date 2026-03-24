import { ArrowRight, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { businessInfo } from "../data/content";

function CtaSection() {
  return (
    <section className="section cta-wrap">
      <div className="container">
        <Reveal className="cta-panel">
          <p className="eyebrow">Ready To Print Something Exceptional?</p>
          <h2>Turn your concept into a premium printed statement.</h2>
          <p>
            Share your requirement and get design-first guidance on paper, finish, and format for
            the best visual impact.
          </p>
          <div className="cta-actions">
            <a className="btn btn-dark" href={`tel:+${businessInfo.mobileRaw}`}>
              <Phone size={16} />
              Call {businessInfo.mobileDisplay}
            </a>
            <a className="btn btn-glass-light" href="#contact">
              Get A Print Consultation
              <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default CtaSection;
