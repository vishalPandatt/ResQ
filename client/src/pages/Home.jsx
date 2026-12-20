
import {
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Radio,
  MapPin,
  Clock3,
  HeartHandshake,
  CloudLightning,
  Newspaper,
  Activity,
  PlusCircle,
} from "lucide-react";

import { Link } from "react-router-dom";

import "./Home.css";
import DisasterAlerts from "../components/DisasterAlerts";

function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="hero-section">
        <div className="resq-container hero-grid">
          <div className="hero-content">
            <div className="hero-label">
              <Radio size={16} />
              Disaster Awareness & Emergency Response
            </div>

            <h1>
              Stay Prepared.
              <span>Stay Safe.</span>
              Save Lives.
            </h1>

            <p className="hero-description">
              Disasters can happen anytime. ResQ helps you stay
              informed, prepare for emergencies and protect the
              people who matter most.
            </p>

            <div className="hero-buttons">
              <a href="#alerts" className="btn-primary">
                Explore Alerts <ArrowRight size={19} />
              </a>

              <a href="#safety" className="btn-outline">
                Safety Guidelines
              </a>
            </div>

            <div className="hero-note">
              <ShieldCheck size={20} />
              Building safer and prepared communities.
            </div>
          </div>

          {/* Right visual */}
          <div className="hero-visual">
            <div className="overview-card">
              <div className="overview-header">
                <div>
                  <span>RESQ PLATFORM</span>
                  <h3>Emergency Preparedness</h3>
                </div>
                <ShieldCheck size={27} />
              </div>

              <div className="hero-illustration">
                <div className="circle circle-one" />
                <div className="circle circle-two" />
                <div className="circle circle-three" />

                <div className="shield-icon">
                  <ShieldCheck size={64} />
                </div>

                <div className="floating-icon floating-top">
                  <CloudLightning size={25} />
                </div>

                <div className="floating-icon floating-bottom">
                  <MapPin size={25} />
                </div>
              </div>

              <div className="overview-stats">
                <div>
                  <Activity size={20} />
                  <span>Awareness</span>
                  <strong>Stay Alert</strong>
                </div>

                <div>
                  <Clock3 size={20} />
                  <span>Preparedness</span>
                  <strong>Act Early</strong>
                </div>
              </div>

              <p className="overview-footer">
                Be informed. Be prepared. Be safe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="about">
        <div className="resq-container">
          <div className="section-heading">
            <span>WHY RESQ?</span>
            <h2>Preparedness Makes a Difference</h2>
            <p>
              The right information and timely action can make
              communities stronger and safer during emergencies.
            </p>
          </div>

          <div className="feature-grid">
            <FeatureCard
              icon={<AlertTriangle size={27} />}
              title="Real-time Alerts"
              description="Stay informed about disaster situations and important emergency updates."
              color="orange"
            />

            <FeatureCard
              icon={<ShieldCheck size={27} />}
              title="Safety Guidelines"
              description="Learn how to stay safe before, during and after natural disasters."
              color="blue"
              link="#safety"
            />

            <FeatureCard
              icon={<HeartHandshake size={27} />}
              title="Volunteer Support"
              description="Connect communities with volunteers and people who need assistance."
              color="green"
            />
          </div>
        </div>
      </section>

      {/* DISASTER ALERTS */}
      <section className="content-section" id="alerts">
        <div className="resq-container">

          {/* REPORT DISASTER BUTTON */}
          <div className="report-disaster-link">
            <Link to="/report-disaster">
              <PlusCircle size={18} />
              Report a Disaster
            </Link>
          </div>

          <SectionTitle
            eyebrow="STAY INFORMED"
            title="Latest Disaster Alerts"
            description="Stay updated with disaster reports, their severity and affected locations."
          />

          <DisasterAlerts />
        </div>
      </section>

      {/* DISASTER NEWS */}
      <section className="content-section news-section" id="news">
        <div className="resq-container">
          <SectionTitle
            eyebrow="LATEST UPDATES"
            title="Disaster News & Awareness"
            description="Stay aware of disaster developments and learn how communities can prepare."
          />

          <div className="news-placeholder">
            <Newspaper size={34} />
            <div>
              <h3>News updates coming soon</h3>
              <p>
                We'll integrate a reliable news source to display
                relevant disaster-related updates here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SAFETY GUIDES */}
      <section className="content-section" id="safety">
        <div className="resq-container">
          <SectionTitle
            eyebrow="BE PREPARED"
            title="Know What To Do"
            description="Basic preparedness knowledge can help you make safer decisions during emergencies."
          />

          <div className="guide-grid">
            <GuideCard
              icon={<CloudLightning size={28} />}
              title="During a Thunderstorm"
              description="Understand lightning risks and basic precautions during severe weather."
            />

            <GuideCard
              icon={<Activity size={28} />}
              title="During an Earthquake"
              description="Learn the basic Drop, Cover and Hold On safety procedure."
            />

            <GuideCard
              icon={<MapPin size={28} />}
              title="During a Flood"
              description="Understand evacuation awareness and the importance of avoiding floodwater."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="resq-container cta-content">
          <div>
            <span>TOGETHER WE ARE STRONGER</span>
            <h2>Help Build a Safer Community.</h2>
            <p>
              Join ResQ and become part of a community that values
              awareness, preparedness and helping others.
            </p>
          </div>

          <a href="/register" className="btn-white">
            Join ResQ <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="resq-container footer-content">
          <div>
            <a href="/" className="footer-logo">
              <ShieldCheck size={25} />
              Res<span>Q</span>
            </a>
            <p>
              Awareness today. Preparedness tomorrow.
              Safer communities always.
            </p>
          </div>

          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#alerts">Alerts</a>
            <a href="#news">News</a>
            <a href="#safety">Safety Guides</a>
          </div>

          <div className="footer-bottom">
            © {new Date().getFullYear()} ResQ. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description, color, link = "#alerts" }) {
  return (
    <article className="feature-card">
      <div className={`feature-icon ${color}`}>
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={link}>
        Learn More <ArrowRight size={16} />
      </a>
    </article>
  );
}

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function GuideCard({ icon, title, description }) {
  return (
    <article className="guide-card">
      <div className="guide-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <a href="#safety">
        Read Guidelines <ArrowRight size={16} />
      </a>
    </article>
  );
}

export default Home;
