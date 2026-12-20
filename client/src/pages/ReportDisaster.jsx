
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, Send } from "lucide-react";
import api from "../services/api";
import "./ReportDisaster.css";

function ReportDisaster() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    type: "",
    severity: "",
    location: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const response = await api.post("/disasters/report", formData);

      setSuccess(
        response.data.message || "Disaster report submitted successfully."
      );

      setFormData({
        title: "",
        type: "",
        severity: "",
        location: "",
        description: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to submit report. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-page">
      <div className="report-container">
        <div className="report-heading">
          <div className="report-icon">
            <AlertTriangle size={28} />
          </div>

          <h1>Report a Disaster</h1>
          <p>
            Help your community stay safe. Share accurate information
            about a disaster in your area.
          </p>
        </div>

        {error && <div className="report-error">{error}</div>}
        {success && <div className="report-success">{success}</div>}

        <form onSubmit={handleSubmit} className="report-form">
          <div className="form-group">
            <label htmlFor="title">Disaster Title</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="e.g. Heavy rainfall in Agra"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="type">Disaster Type</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="">Select type</option>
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

            <div className="form-group">
              <label htmlFor="severity">Severity</label>
              <select
                id="severity"
                name="severity"
                value={formData.severity}
                onChange={handleChange}
                required
              >
                <option value="">Select severity</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              name="location"
              placeholder="Enter affected area or city"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              rows="5"
              placeholder="Describe what happened and any important details..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="report-submit-btn"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Report"}
            {!loading && <Send size={18} />}
          </button>

          <button
            type="button"
            className="report-cancel-btn"
            onClick={() => navigate("/dashboard")}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default ReportDisaster;
