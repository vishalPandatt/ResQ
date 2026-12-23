
import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import api from "../services/api";
import { RefreshCw, MapPin } from "lucide-react";
import "./DisasterMap.css";

// Custom marker based on disaster severity
const getMarkerIcon = (severity) => {
  const colors = {
    low: "#16a34a",
    medium: "#eab308",
    high: "#ea580c",
    critical: "#dc2626",
  };

  return L.divIcon({
    className: "disaster-map-marker",
    html: `<div style="
      background:${colors[severity] || "#2563eb"};
      width:18px;
      height:18px;
      border:3px solid white;
      border-radius:50%;
      box-shadow:0 2px 8px rgba(0,0,0,0.35);
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

// Automatically adjust map according to visible disasters
function MapUpdater({ disasters }) {
  const map = useMap();

  useEffect(() => {
    if (disasters.length > 0) {
      const positions = disasters.map((item) => [
        Number(item.latitude),
        Number(item.longitude),
      ]);

      map.fitBounds(positions, {
        padding: [40, 40],
        maxZoom: 12,
      });
    }
  }, [disasters, map]);

  return null;
}

function DisasterMap() {
  const [disasters, setDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedType, setSelectedType] = useState("all");
  const [selectedSeverity, setSelectedSeverity] = useState("all");

  // Fetch active disasters from backend
  const fetchDisasters = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/disasters", {
        params: {
          page: 1,
          limit: 100,
        },
      });

      const data = response.data.disasters || [];

      const mappedDisasters = data.filter((item) => {
        const latitude = Number(item.latitude);
        const longitude = Number(item.longitude);

        return (
          item.status === "active" &&
          item.latitude !== null &&
          item.latitude !== undefined &&
          item.longitude !== null &&
          item.longitude !== undefined &&
          Number.isFinite(latitude) &&
          Number.isFinite(longitude) &&
          latitude >= -90 &&
          latitude <= 90 &&
          longitude >= -180 &&
          longitude <= 180
        );
      });

      setDisasters(mappedDisasters);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load disaster locations."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDisasters();
  }, []);

  // Filter disasters according to selected options
  const filteredDisasters = disasters.filter((disaster) => {
    const matchesType =
      selectedType === "all" ||
      disaster.type?.toLowerCase() === selectedType;

    const matchesSeverity =
      selectedSeverity === "all" ||
      disaster.severity?.toLowerCase() === selectedSeverity;

    return matchesType && matchesSeverity;
  });

  return (
    <section className="disaster-map-section">

      {/* MAP HEADER */}
      <div className="disaster-map-header">
        <div>
          <span className="disaster-map-label">
            <MapPin size={16} />
            LIVE MONITORING
          </span>

          <h2>Disaster Map</h2>

          <p>
            Explore active disaster locations across the region.
          </p>
        </div>

        <button
          className="disaster-map-refresh"
          onClick={fetchDisasters}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* DISASTER FILTERS */}
      <div className="disaster-map-filters">

        <div className="disaster-filter-group">
          <label htmlFor="disaster-type">
            Disaster Type
          </label>

          <select
            id="disaster-type"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="flood">Flood</option>
            <option value="earthquake">Earthquake</option>
            <option value="fire">Fire</option>
            <option value="cyclone">Cyclone</option>
            <option value="landslide">Landslide</option>
            <option value="tsunami">Tsunami</option>
            <option value="drought">Drought</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="disaster-filter-group">
          <label htmlFor="disaster-severity">
            Severity
          </label>

          <select
            id="disaster-severity"
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
          >
            <option value="all">All Severities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>

      </div>

      {/* SEVERITY LEGEND */}
      <div className="disaster-map-legend">
        <span>
          <i className="legend-dot low" />
          Low
        </span>

        <span>
          <i className="legend-dot medium" />
          Medium
        </span>

        <span>
          <i className="legend-dot high" />
          High
        </span>

        <span>
          <i className="legend-dot critical" />
          Critical
        </span>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <p className="disaster-map-error">
          {error}
        </p>
      )}

      {/* MAP */}
      <div className="disaster-map-wrapper">

        <MapContainer
          center={[27.1767, 78.0081]}
          zoom={6}
          scrollWheelZoom={true}
          className="disaster-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapUpdater disasters={filteredDisasters} />

          {filteredDisasters.map((disaster) => (
            <Marker
              key={disaster._id}
              position={[
                Number(disaster.latitude),
                Number(disaster.longitude),
              ]}
              icon={getMarkerIcon(disaster.severity)}
            >
              <Popup>
                <div className="disaster-map-popup">
                  <h3>{disaster.title}</h3>

                  <p>{disaster.description}</p>

                  <p>
                    <strong>Type:</strong>{" "}
                    {disaster.type}
                  </p>

                  <p>
                    <strong>Severity:</strong>{" "}
                    {disaster.severity}
                  </p>

                  <p>
                    <strong>Location:</strong>{" "}
                    {disaster.location}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    {disaster.status}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {!loading && !error && filteredDisasters.length === 0 && (
          <div className="disaster-map-empty">
            No disasters found for the selected filters.
          </div>
        )}

        {loading && (
          <div className="disaster-map-loading">
            Loading disaster locations...
          </div>
        )}

      </div>

      {/* DISASTER COUNT */}
      <p className="disaster-map-count">
        Showing {filteredDisasters.length} of {disasters.length} active disaster location(s).
      </p>

    </section>
  );
}

export default DisasterMap;
