import {
  Users,
  Activity,
  ShieldCheck,
  Clock,
} from "lucide-react";

const stats = [
  {
    icon: <Users size={28} />,
    value: "10,000+",
    label: "Active Users",
  },
  {
    icon: <Activity size={28} />,
    value: "25,000+",
    label: "Assessments Done",
  },
  {
    icon: <ShieldCheck size={28} />,
    value: "98%",
    label: "Accuracy Rate",
  },
  {
    icon: <Clock size={28} />,
    value: "24/7",
    label: "Support",
  },
];

export default function Stats() {
  return (
    <section className="stats-section" id="stats">
      <div className="container stats-shell">
        <div className="stats-intro">
          <span className="section-kicker">Trusted signals</span>
          <h2>Built for responsive, guided care</h2>
        </div>

        <div className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <div className="stat-icon">{stat.icon}</div>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
