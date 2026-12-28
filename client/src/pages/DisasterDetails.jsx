
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Calendar,
  ArrowLeft,
  AlertTriangle,
  ExternalLink,
} from "lucide-react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import L from "leaflet";
import api from "../services/api";
import "./DisasterDetails.css";

const disasterIcon = L.divIcon({
  className: "disaster-details-marker",
  html: `
    <div class="location-marker-pin">
      <span></span>
    </div>
  `,
  iconSize: [30, 40],
  iconAnchor: [15, 40],
});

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
    return (
      <div className="details-message">
        Loading disaster details...
      </div>
    );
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

  const latitude = Number(disaster.latitude);
  const longitude = Number(disaster.longitude);

  const hasCoordinates =
    disaster.latitude !== null &&
    disaster.latitude !== undefined &&
    disaster.longitude !== null &&
    disaster.longitude !== undefined &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180;

  const locationName =
    typeof disaster.location === "object"
      ? disaster.location?.address || "Location unavailable"
      : disaster.location || "Location unavailable";

  const googleMapsUrl = hasCoordinates
    ? `https://www.google.com/maps?q=${latitude},${longitude}`
    : "";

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
            {locationName}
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

        {/* DISASTER LOCATION MAP */}
        <div className="details-location-section">
          <div className="details-location-heading">
            <h2>
              <MapPin size={20} />
              Disaster Location
            </h2>

            <p>
              Exact affected area reported for this disaster.
            </p>
          </div>

          {hasCoordinates ? (
            <>
              <div className="details-map-wrapper">
                <MapContainer
                  center={[latitude, longitude]}
                  zoom={14}
                  scrollWheelZoom={true}
                  className="details-leaflet-map"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  <Marker
                    position={[latitude, longitude]}
                    icon={disasterIcon}
                  >
                    <Popup>
                      <strong>{disaster.title}</strong>
                      <br />
                      {locationName}
                    </Popup>
                  </Marker>
                </MapContainer>
              </div>

              <div className="details-map-footer">
                <div>
                  <span>Latitude: {latitude}</span>
                  <span>Longitude: {longitude}</span>
                </div>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="details-map-link"
                >
                  Open in Google Maps
                  <ExternalLink size={16} />
                </a>
              </div>
            </>
          ) : (
            <div className="details-map-unavailable">
              <MapPin size={22} />
              <p>
                Exact map coordinates are not available for this
                disaster report.
              </p>
              <span>{locationName}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default DisasterDetails;
