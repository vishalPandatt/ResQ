
import {
  Activity,
  Waves,
  Flame,
  Wind,
  Mountain,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./SafetyGuides.css";

function SafetyGuides() {
  const guides = [
    {
      title: "Earthquake Safety",
      type: "Earthquake",
      icon: Activity,
      color: "blue",
      description:
        "Learn how to protect yourself before, during, and after an earthquake.",
      steps: [
        "Drop, Cover, and Hold On.",
        "Stay away from windows and heavy furniture.",
        "If outdoors, move to an open area.",
        "After shaking stops, check for injuries and hazards.",
      ],
    },
    {
      title: "Flood Safety",
      type: "Flood",
      icon: Waves,
      color: "cyan",
      description:
        "Prepare for flooding and understand how to stay safe in rising water.",
      steps: [
        "Move to higher ground immediately.",
        "Never walk or drive through floodwater.",
        "Switch off electricity if it is safe to do so.",
        "Follow official evacuation instructions.",
      ],
    },
    {
      title: "Fire Safety",
      type: "Fire",
      icon: Flame,
      color: "orange",
      description:
        "Understand fire prevention, evacuation, and emergency response.",
      steps: [
        "Raise the alarm and alert others.",
        "Use stairs instead of elevators.",
        "Stay low under smoke.",
        "Call emergency services once safe.",
      ],
    },
    {
      title: "Cyclone Safety",
      type: "Cyclone",
      icon: Wind,
      color: "purple",
      description:
        "Know how to prepare your home and stay protected during cyclones.",
      steps: [
        "Secure doors, windows, and loose objects.",
        "Keep emergency supplies ready.",
        "Stay indoors and away from windows.",
        "Follow official weather and evacuation updates.",
      ],
    },
    {
      title: "Landslide Safety",
      type: "Landslide",
      icon: Mountain,
      color: "green",
      description:
        "Recognize warning signs and take precautions in landslide-prone areas.",
      steps: [
        "Watch for cracks in the ground and unusual water flow.",
        "Move away from slopes when danger is suspected.",
        "Avoid crossing active landslide areas.",
        "Follow evacuation instructions.",
      ],
    },
  ];

  return (
    <main className="safety-guides-page">
      <section className="safety-hero">
        <div className="safety-hero-content">
          <span className="safety-label">
            <ShieldCheck size={16} />
            EMERGENCY PREPAREDNESS
          </span>

          <h1>Be Prepared. Stay Safe.</h1>

          <p>
            Learn what to do before, during, and after natural disasters.
            The right knowledge can help protect you and your loved ones.
          </p>

          <Link to="/report-disaster" className="safety-report-link">
            Report a Disaster <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="safety-guides-container">
        <div className="safety-section-heading">
          <span>SAFETY RESOURCES</span>
          <h2>Disaster Safety Guides</h2>
          <p>
            Explore practical safety instructions for different emergency
            situations.
          </p>
        </div>

        <div className="safety-guides-grid">
          {guides.map((guide) => {
            const Icon = guide.icon;

            return (
              <article className="safety-guide-card" key={guide.type}>
                <div className={`safety-guide-icon ${guide.color}`}>
                  <Icon size={26} />
                </div>

                <span className="safety-guide-type">{guide.type}</span>

                <h3>{guide.title}</h3>

                <p className="safety-guide-description">
                  {guide.description}
                </p>

                <div className="safety-guide-steps">
                  <h4>Important Safety Tips</h4>

                  <ul>
                    {guide.steps.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="safety-emergency-note">
          <ShieldCheck size={24} />
          <div>
            <h3>Remember</h3>
            <p>
              Always follow instructions from local authorities and
              emergency response teams. Your safety comes first.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default SafetyGuides;
