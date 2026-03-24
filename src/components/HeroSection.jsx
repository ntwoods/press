import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { businessInfo, heroHighlights } from "../data/content";

function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Crafted in India. Designed to Impress.</p>
          <h1>
            Print That Feels
            <span> Like a Signature Experience</span>
          </h1>
          <p className="hero-subtext">
            From elegant wedding invites to high-impact business collateral,{" "}
            {businessInfo.brand} delivers visual excellence, tactile luxury, and precise execution
            for every print story.
          </p>

          <div className="hero-actions">
            <a href="#services" className="btn btn-gradient">
              Explore Services
              <ArrowRight size={16} />
            </a>
            <a href={`https://wa.me/${businessInfo.mobileRaw}`} className="btn btn-glass">
              <MessageCircle size={16} />
              WhatsApp Enquiry
            </a>
          </div>

          <div className="hero-highlights">
            {heroHighlights.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1 }}
        >
          <div className="floating-panel panel-main">
            <strong>Design. Proof. Print. Delight.</strong>
            <p>Premium finish combinations curated for modern Indian brands and celebrations.</p>
          </div>
          <div className="floating-panel panel-secondary">
            <small>Proprietor</small>
            <h3>{businessInfo.proprietor}</h3>
            <a href={`tel:+${businessInfo.mobileRaw}`}>
              <Phone size={15} />
              {businessInfo.mobileDisplay}
            </a>
          </div>
          <div className="hero-rings" />
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
