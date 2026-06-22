import { HeartPulse } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="site-nav">
      <div className="nav-shell">
        <a className="brand" href="#">
          <div className="brand-mark">
            <HeartPulse size={22} />
          </div>

          <div className="brand-copy">
            <span className="brand-name">AfyaTech</span>
            <span className="brand-tagline">AI Health Assistant</span>
          </div>
        </a>

        <div className="nav-links">
          <a href="#" aria-current="page">Home</a>
          <a href="#features">Features</a>
          <a href="#stats">Impact</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        <div className="nav-actions">
          <button className="button button-secondary">Login</button>
          <button className="button button-primary">Get Started</button>
        </div>
      </div>
    </nav>
  );
}
