
import { useMemo, useState } from "react";
import {
  Phone,
  ShieldCheck,
  Flame,
  Ambulance,
  Users,
  Baby,
  AlertTriangle,
  Wind,
  PhoneCall,
  Search,
  Copy,
  Check,
  HeartPulse,
  Info,
} from "lucide-react";

import "./EmergencyContacts.css";

function EmergencyContacts() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedNumber, setCopiedNumber] = useState("");

  const contacts = [
    {
      id: 1,
      title: "National Emergency",
      number: "112",
      description: "Police, fire, ambulance and other emergency assistance.",
      category: "Safety",
      icon: ShieldCheck,
      color: "blue",
      primary: true,
    },
    {
      id: 2,
      title: "Fire Services",
      number: "101",
      description: "Report fire incidents and request fire rescue assistance.",
      category: "Fire & Rescue",
      icon: Flame,
      color: "orange",
    },
    {
      id: 3,
      title: "Ambulance",
      number: "108",
      description: "Emergency medical assistance and ambulance service.",
      category: "Medical",
      icon: Ambulance,
      color: "green",
    },
    {
      id: 4,
      title: "National Ambulance",
      number: "102",
      description: "Ambulance service, including maternal and child health transport.",
      category: "Medical",
      icon: HeartPulse,
      color: "green",
    },
    {
      id: 5,
      title: "Disaster Relief (UP)",
      number: "1070",
      description: "Uttar Pradesh disaster management and relief assistance.",
      category: "Fire & Rescue",
      icon: AlertTriangle,
      color: "red",
    },
    {
      id: 6,
      title: "Women Helpline (UP)",
      number: "1090",
      description: "Women Power Line assistance in Uttar Pradesh.",
      category: "Safety",
      icon: Users,
      color: "purple",
    },
    {
      id: 7,
      title: "Child Helpline",
      number: "1098",
      description: "Emergency support for children in distress.",
      category: "Safety",
      icon: Baby,
      color: "cyan",
    },
    {
      id: 8,
      title: "LPG Gas Leakage",
      number: "1906",
      description: "Report LPG gas leakage emergencies.",
      category: "Other",
      icon: Wind,
      color: "orange",
    },
    {
      id: 9,
      title: "Cyber Crime",
      number: "1930",
      description: "Report financial cyber fraud and cybercrime.",
      category: "Other",
      icon: PhoneCall,
      color: "blue",
    },
  ];

  const categories = [
    "All",
    "Medical",
    "Fire & Rescue",
    "Safety",
    "Other",
  ];

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const matchesCategory =
        activeCategory === "All" ||
        contact.category === activeCategory;

      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        contact.title.toLowerCase().includes(search) ||
        contact.number.includes(search) ||
        contact.description.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const handleCopy = async (number) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedNumber(number);

      setTimeout(() => {
        setCopiedNumber((current) =>
          current === number ? "" : current
        );
      }, 2000);
    } catch {
      window.prompt("Copy this emergency number:", number);
    }
  };

  return (
    <main className="emergency-page">

      {/* HERO SECTION */}
      <section className="emergency-hero">
        <div className="emergency-hero-content">
          <span className="emergency-label">
            <ShieldCheck size={17} />
            RESQ EMERGENCY SUPPORT
          </span>

          <h1>
            Help Is Just a <span>Call Away.</span>
          </h1>

          <p>
            Emergencies can happen anytime. Find the right emergency
            service, contact support, and take action quickly.
          </p>

          <div className="emergency-hero-actions">
            <a href="tel:112" className="emergency-call-main">
              <Phone size={19} />
              Call Emergency 112
            </a>

            <span className="emergency-available">
              <span className="available-dot"></span>
              National emergency number
            </span>
          </div>
        </div>
      </section>

      <section className="emergency-container">

        {/* QUICK EMERGENCY ACTION */}
        <div className="emergency-quick-panel">
          <div className="quick-panel-icon">
            <AlertTriangle size={25} />
          </div>

          <div className="quick-panel-content">
            <h2>Facing an emergency?</h2>
            <p>
              For immediate police, fire or medical assistance,
              call the national emergency number.
            </p>
          </div>

          <a href="tel:112" className="quick-call-button">
            <Phone size={17} />
            Call 112
          </a>
        </div>

        {/* DIRECTORY HEADING */}
        <div className="emergency-heading">
          <div>
            <span>EMERGENCY DIRECTORY</span>
            <h2>Find Emergency Contacts</h2>
            <p>
              Search and find the right helpline for your situation.
            </p>
          </div>

          <div className="emergency-total">
            <ShieldCheck size={18} />
            <span>{contacts.length} Helplines</span>
          </div>
        </div>

        {/* SEARCH */}
        <div className="emergency-search-wrapper">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search service or phone number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search emergency contacts"
          />

          {searchTerm && (
            <button
              type="button"
              className="emergency-clear-search"
              onClick={() => setSearchTerm("")}
            >
              Clear
            </button>
          )}
        </div>

        {/* CATEGORY FILTERS */}
        <div className="emergency-categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`emergency-category-btn ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
              <span>
                {category === "All"
                  ? contacts.length
                  : contacts.filter(
                      (contact) => contact.category === category
                    ).length}
              </span>
            </button>
          ))}
        </div>

        {/* CONTACT RESULTS */}
        <div className="emergency-results-heading">
          <h3>
            {activeCategory === "All"
              ? "All Emergency Services"
              : activeCategory}
          </h3>

          <span>
            {filteredContacts.length} results
          </span>
        </div>

        <div className="emergency-contact-grid">
          {filteredContacts.map((contact) => {
            const Icon = contact.icon;

            return (
              <article
                className={`emergency-contact-card ${
                  contact.primary ? "primary-contact" : ""
                }`}
                key={contact.id}
              >
                <div className="emergency-card-top">
                  <div className={`emergency-contact-icon ${contact.color}`}>
                    <Icon size={24} />
                  </div>

                  {contact.primary && (
                    <span className="primary-contact-label">
                      PRIMARY
                    </span>
                  )}
                </div>

                <span className="emergency-contact-category">
                  {contact.category}
                </span>

                <h3>{contact.title}</h3>

                <p className="emergency-contact-description">
                  {contact.description}
                </p>

                <div className="emergency-contact-footer">
                  <strong>{contact.number}</strong>

                  <div className="emergency-contact-actions">
                    <button
                      type="button"
                      className="emergency-copy-button"
                      onClick={() => handleCopy(contact.number)}
                      title="Copy phone number"
                      aria-label={`Copy ${contact.number}`}
                    >
                      {copiedNumber === contact.number ? (
                        <Check size={16} />
                      ) : (
                        <Copy size={16} />
                      )}
                    </button>

                    <a
                      href={`tel:${contact.number}`}
                      className="emergency-call-button"
                      aria-label={`Call ${contact.title}`}
                    >
                      <Phone size={15} />
                      Call
                    </a>
                  </div>
                </div>

                {copiedNumber === contact.number && (
                  <p className="emergency-copied-message">
                    Number copied successfully!
                  </p>
                )}
              </article>
            );
          })}
        </div>

        {/* NO RESULTS */}
        {filteredContacts.length === 0 && (
          <div className="emergency-no-results">
            <Search size={35} />
            <h3>No contacts found</h3>
            <p>
              Try another search term or choose a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setActiveCategory("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* IMPORTANT INFORMATION */}
        <div className="emergency-reminder">
          <div className="emergency-reminder-icon">
            <Info size={23} />
          </div>

          <div>
            <h3>Important Emergency Instructions</h3>

            <ul>
              <li>Stay calm and clearly explain the emergency.</li>
              <li>Share your exact location with the responder.</li>
              <li>Follow instructions from emergency authorities.</li>
              <li>Do not make false or unnecessary emergency calls.</li>
            </ul>
          </div>
        </div>

        <div className="emergency-disclaimer">
          <ShieldCheck size={17} />
          <p>
            Emergency services and availability may vary by location.
            In an immediate emergency, call 112 first.
          </p>
        </div>

      </section>
    </main>
  );
}

export default EmergencyContacts;
