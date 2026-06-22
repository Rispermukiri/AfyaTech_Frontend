import { ArrowRight } from "lucide-react";
import heroImage from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">AI Powered Healthcare For Africa</span>

          <h1>
            Smart Health.
            <br />
            <span>Better Lives.</span>
          </h1>

          <p className="hero-lede">
            AfyaTech uses artificial intelligence to help you understand
            symptoms, assess risks, and connect with healthcare providers.
          </p>

          <div className="hero-actions">
            <button className="button button-primary button-large">
              Check Symptoms
              <ArrowRight size={18} />
            </button>

            <button className="button button-secondary button-large">
              Get Started
            </button>
          </div>
        </div>

        <div className="hero-visual" aria-label="AI assisted health overview">
          <div className="hero-image-panel">
            <img src={heroImage} alt="Healthcare professional using AfyaTech" />
          </div>

          <div className="ai-card">
            <span className="ai-card-label">AI insight</span>
            <strong>Low risk indicators detected</strong>
            <p>Recommended next step: monitor symptoms and hydrate.</p>
          </div>

          <div className="risk-card">
            <span>Risk score</span>
            <strong>18%</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
