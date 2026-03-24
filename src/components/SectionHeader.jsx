import Reveal from "./Reveal";

function SectionHeader({ eyebrow, title, description, align = "left" }) {
  return (
    <Reveal className={`section-header ${align === "center" ? "center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-description">{description}</p>
    </Reveal>
  );
}

export default SectionHeader;
