import {
  Brain,
  Shield,
  FileText,
  MessageCircle,
  Hospital,
} from "lucide-react";

const features = [
  {
    icon: <Brain />,
    title: "AI Symptom Analysis",
    description:
      "Describe symptoms in plain language and receive structured health guidance."
  },

  {
    icon: <Shield />,
    title: "Risk Assessment",
    description:
      "Clear low, medium, or high risk signals help you decide what to do next."
  },

  {
    icon: <FileText />,
    title: "Health History",
    description:
      "Keep consultations, reports, and previous checks organized in one place."
  },

  {
    icon: <Hospital />,
    title: "Find Care",
    description:
      "Connect with nearby providers when symptoms need professional review."
  },

  {
    icon: <MessageCircle />,
    title: "AI Assistant",
    description:
      "Ask follow-up questions through a calm assistant built for health support."
  }
];

export default function Features() {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">Clinical tools</span>
          <h2>Everything you need for better health decisions</h2>
          <p>
            Designed for clarity, speed, and confidence across everyday
            symptom checks and provider handoffs.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="feature-card"
            >
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
