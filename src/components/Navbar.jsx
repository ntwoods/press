import { Phone } from "lucide-react";
import { businessInfo, navItems } from "../data/content";

function Navbar() {
  return (
    <header className="site-nav-shell">
      <nav className="site-nav container">
        <a href="#home" className="brand-lockup" aria-label={`${businessInfo.brand} home`}>
          <span className="brand-mark">PP</span>
          <span>
            <strong>{businessInfo.brand}</strong>
            <small>Premium Print Studio</small>
          </span>
        </a>

        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <a className="btn btn-small btn-dark" href={`tel:+${businessInfo.mobileRaw}`}>
          <Phone size={16} />
          Call Now
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
