import { businessInfo } from "../data/content";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>{businessInfo.brand}</strong>
          <p>{businessInfo.tagline}</p>
        </div>
        <small>
          {new Date().getFullYear()} {businessInfo.brand}. Crafted with precision in India.
        </small>
      </div>
    </footer>
  );
}

export default Footer;
