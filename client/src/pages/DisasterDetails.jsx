
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Calendar, ArrowLeft, AlertTriangle } from "lucide-react";
import api from "../services/api";
import "./DisasterDetails.css";

function DisasterDetails() {
  const { id } = useParams();

  const [disaster, setDisaster] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDisaster = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/disasters/${id}`);

        if (!response.data.success) {
          throw new Error("Unable to fetch disaster details.");
        }

        setDisaster(response.data.disaster);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          err.message ||
          "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDisaster();
  }, [id]);

  if (loading) {
    return <div className="details-message">Loading disaster details...</div>;
  }

  if (error || !disaster) {
    return (
      <div className="details-message error">
        <AlertTriangle size={24} />
        <p>{error || "Disaster not found."}</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <section className="disaster-details-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} />
        Back to Alerts
      </Link>

      <div className="details-card">
        <div className="details-header">
          <div>
            <span className={`severity-badge ${disaster.severity}`}>
              {disaster.severity}
            </span>

            <h1>{disaster.title}</h1>
          </div>

          <span className={`status-badge ${disaster.status}`}>
            {disaster.status}
          </span>
        </div>

        <p className="details-description">
          {disaster.description}
        </p>

        <div className="details-info">
          <p>
            <MapPin size={18} />
            {typeof disaster.location === "object"
              ? disaster.location?.address || "Location unavailable"
              : disaster.location || "Location unavailable"}
          </p>

          <p>
            <Calendar size={18} />
            {disaster.createdAt
              ? new Date(disaster.createdAt).toLocaleString()
              : "Date unavailable"}
          </p>
        </div>

        <div className="details-type">
          <strong>Disaster Type:</strong> {disaster.type}
        </div>
      </div>
    </section>
  );
}

export default DisasterDetails;
