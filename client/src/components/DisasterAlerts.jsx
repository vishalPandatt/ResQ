
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  MapPin,
  Clock,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  X,
} from "lucide-react";

import { getDisasters } from "../services/api";
import "./DisasterAlerts.css";

function DisasterAlerts() {
  const [disasters, setDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({
    type: "",
    severity: "",
    status: "",
    location: "",
  });

  const [appliedFilters, setAppliedFilters] = useState({
    type: "",
    severity: "",
    status: "",
    location: "",
  });

  const fetchDisasters = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDisasters(page, appliedFilters);

      if (!data.success) {
        throw new Error("Unable to fetch disaster alerts.");
      }

      setDisasters(data.disasters || []);
      setTotalPages(data.totalPages || 1);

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

  useEffect(() => {
    fetchDisasters();
  }, [page, appliedFilters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const applyFilters = () => {
    setPage(1);
    setAppliedFilters({ ...filters });
  };

  const clearFilters = () => {
    const emptyFilters = {
      type: "",
      severity: "",
      status: "",
      location: "",
    };

    setFilters(emptyFilters);
    setAppliedFilters(emptyFilters);
    setPage(1);
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const getSeverityClass = (severity) => {
    const value = severity?.toLowerCase();

    if (value === "critical") return "critical";
    if (value === "high") return "high";
    if (value === "medium") return "medium";

    return "low";
  };

  const getStatusClass = (status) => {
    const value = status?.toLowerCase();

    if (value === "active") return "active";
    if (value === "resolved") return "resolved";
    if (value === "reported") return "reported";
    if (value === "rejected") return "rejected";

    return "";
  };

  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <div className="disaster-alerts">

      {/* FILTER SECTION */}

      <div className="alert-filter-section">

        <div className="filter-heading">
          <div>
            <h3>
              <Filter size={19} />
              Filter Disaster Alerts
            </h3>
            <p>Find disaster reports by type, severity or location.</p>
          </div>

          {hasFilters && (
            <button
              className="clear-filter-btn"
              onClick={clearFilters}
            >
              <X size={15} />
              Clear filters
            </button>
          )}
        </div>

        <div className="filter-controls">

          <div className="filter-field">
            <label htmlFor="type">Disaster Type</label>

            <input
              id="type"
              type="text"
              name="type"
              placeholder="e.g. flood, earthquake"
              value={filters.type}
              onChange={handleFilterChange}
            />
          </div>

          <div className="filter-field">
            <label htmlFor="severity">Severity</label>

            <select
              id="severity"
              name="severity"
              value={filters.severity}
              onChange={handleFilterChange}
            >
              <option value="">All Severities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="status">Status</label>

            <select
              id="status"
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="resolved">Resolved</option>
              <option value="reported">Reported</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="location">Location</label>

            <input
              id="location"
              type="text"
              name="location"
              placeholder="Search location"
              value={filters.location}
              onChange={handleFilterChange}
            />
          </div>

          <button
            className="apply-filter-btn"
            onClick={applyFilters}
            disabled={loading}
          >
            <Search size={17} />
            Apply Filters
          </button>

        </div>
      </div>

      {/* ALERT COUNT */}

      <div className="alerts-result-heading">
        <div>
          <h3>Disaster Reports</h3>
          <p>
            Showing {disasters.length} of matching reports
          </p>
        </div>

        <button
          className="refresh-btn"
          onClick={fetchDisasters}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* LOADING */}

      {loading ? (
        <div className="alerts-message">
          <RefreshCw className="loading-icon" size={28} />
          <p>Loading disaster alerts...</p>
        </div>

      ) : error ? (

        <div className="alerts-message error-message">
          <AlertTriangle size={30} />
          <h3>Unable to load alerts</h3>
          <p>{error}</p>

          <button onClick={fetchDisasters}>
            Try Again
          </button>
        </div>

      ) : disasters.length === 0 ? (

        <div className="alerts-message">
          <AlertTriangle size={30} />
          <h3>No disaster reports found</h3>
          <p>Try changing your filters or clearing them.</p>

          <button
            className="clear-filter-btn"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>

      ) : (

        <>
          {/* DISASTER CARDS */}

          <div className="alerts-grid">

            {disasters.map((disaster) => (

              <article
                className="disaster-card"
                key={disaster._id}
              >

                <div className="disaster-card-top">

                  <div className="disaster-type">
                    <AlertTriangle size={19} />
                    <span>{disaster.type}</span>
                  </div>

                  <span
                    className={`severity-badge ${getSeverityClass(
                      disaster.severity
                    )}`}
                  >
                    {disaster.severity}
                  </span>

                </div>

                <h3>{disaster.title}</h3>

                <p className="disaster-description">
                  {disaster.description}
                </p>

                <div className="disaster-details">

                  <div>
                    <MapPin size={17} />
                    <span>{disaster.location}</span>
                  </div>

                  <div>
                    <Clock size={17} />
                    <span>
                      {formatDate(disaster.createdAt)}
                    </span>
                  </div>

                </div>

                <div className="disaster-card-footer">

                  <span
                    className={`status-badge ${getStatusClass(
                      disaster.status
                    )}`}
                  >
                    {disaster.status}
                  </span>

                  <span className="report-label">
                    ResQ Report
                  </span>

                </div>

              </article>

            ))}

          </div>

          {/* PAGINATION */}

          <div className="pagination">

            <button
              disabled={page <= 1}
              onClick={() => setPage((prev) => prev - 1)}
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
              <ChevronRight size={18} />
            </button>

          </div>

        </>

      )}

      <p className="alerts-disclaimer">
        ResQ displays submitted disaster reports.
        Always follow official government emergency instructions.
      </p>

    </div>
  );
}

export default DisasterAlerts;
