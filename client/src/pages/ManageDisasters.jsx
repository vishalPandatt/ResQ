
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  MapPin,
  CalendarDays,
  RefreshCw,
  Pencil,
  Trash2,
  CheckCircle,
  X,
} from "lucide-react";

import api from "../services/api";
import "./ManageDisasters.css";

const initialForm = {
  title: "",
  description: "",
  type: "flood",
  severity: "medium",
  location: "",
  status: "active",
};

function ManageDisasters() {
  const [disasters, setDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [editingDisaster, setEditingDisaster] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [actionLoading, setActionLoading] = useState("");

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

      setDisasters(response.data.disasters || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load disasters. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDisasters();
  }, []);

  const filteredDisasters = useMemo(() => {
    return disasters.filter((disaster) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        disaster.title?.toLowerCase().includes(searchText) ||
        disaster.location?.toLowerCase().includes(searchText) ||
        disaster.description?.toLowerCase().includes(searchText);

      const matchesType =
        typeFilter === "all" || disaster.type === typeFilter;

      const matchesSeverity =
        severityFilter === "all" ||
        disaster.severity === severityFilter;

      const matchesStatus =
        statusFilter === "all" || disaster.status === statusFilter;

      return (
        matchesSearch &&
        matchesType &&
        matchesSeverity &&
        matchesStatus
      );
    });
  }, [disasters, search, typeFilter, severityFilter, statusFilter]);

  const handleEdit = (disaster) => {
    setEditingDisaster(disaster._id);

    setFormData({
      title: disaster.title || "",
      description: disaster.description || "",
      type: disaster.type || "other",
      severity: disaster.severity || "medium",
      location: disaster.location || "",
      status: disaster.status || "active",
    });

    setError("");
    setSuccessMessage("");
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccessMessage("");

      await api.patch(
        `/disasters/${editingDisaster}`,
        formData
      );

      setEditingDisaster(null);
      setFormData(initialForm);
      setSuccessMessage("Disaster updated successfully.");

      await fetchDisasters();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to update disaster."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleResolve = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to mark this disaster as resolved?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(id);
      setError("");
      setSuccessMessage("");

      await api.patch(`/disasters/${id}`, {
        status: "resolved",
      });

      setSuccessMessage("Disaster marked as resolved.");
      await fetchDisasters();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to update disaster status."
      );
    } finally {
      setActionLoading("");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this disaster? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setActionLoading(id);
      setError("");
      setSuccessMessage("");

      await api.delete(`/disasters/${id}`);

      setSuccessMessage("Disaster deleted successfully.");
      await fetchDisasters();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to delete disaster."
      );
    } finally {
      setActionLoading("");
    }
  };

  const closeEditForm = () => {
    setEditingDisaster(null);
    setFormData(initialForm);
  };

  if (loading) {
    return (
      <div className="manage-loading">
        <div className="admin-spinner"></div>
        <p>Loading disaster records...</p>
      </div>
    );
  }

  return (
    <div className="manage-disasters-page">
      <div className="manage-header">
        <div>
          <span className="admin-eyebrow">RESQ ADMINISTRATION</span>
          <h1>Manage Disasters</h1>
          <p>View, update, and manage all disaster records.</p>
        </div>

        <button
          className="manage-refresh-btn"
          onClick={fetchDisasters}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {successMessage && (
        <div className="manage-success">
          <CheckCircle size={18} />
          {successMessage}
        </div>
      )}

      {error && (
        <div className="manage-error">
          {error}
        </div>
      )}

      <div className="manage-summary">
        <div>
          <span>Total Records</span>
          <h2>{disasters.length}</h2>
        </div>

        <div>
          <span>Active</span>
          <h2>
            {disasters.filter((item) => item.status === "active").length}
          </h2>
        </div>

        <div>
          <span>Resolved</span>
          <h2>
            {disasters.filter((item) => item.status === "resolved").length}
          </h2>
        </div>

        <div>
          <span>Reported</span>
          <h2>
            {disasters.filter((item) => item.status === "reported").length}
          </h2>
        </div>
      </div>

      <div className="manage-filters">
        <div className="manage-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by title, location, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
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

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
        >
          <option value="all">All Severities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="resolved">Resolved</option>
          <option value="reported">Reported</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="manage-results-heading">
        <h2>Disaster Records</h2>
        <span>{filteredDisasters.length} results</span>
      </div>

      {filteredDisasters.length === 0 ? (
        <div className="manage-empty">
          <Search size={38} />
          <h3>No disasters found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      ) : (
        <div className="manage-disaster-list">
          {filteredDisasters.map((disaster) => (
            <div className="manage-disaster-card" key={disaster._id}>
              <div className="manage-card-top">
                <div>
                  <span className="manage-type">
                    {disaster.type}
                  </span>
                  <h3>{disaster.title}</h3>
                </div>

                <span className={`manage-status ${disaster.status}`}>
                  {disaster.status}
                </span>
              </div>

              <p className="manage-description">
                {disaster.description}
              </p>

              <div className="manage-card-meta">
                <span>
                  <MapPin size={15} />
                  {disaster.location}
                </span>

                <span>
                  <CalendarDays size={15} />
                  {disaster.createdAt
                    ? new Date(disaster.createdAt).toLocaleDateString()
                    : "Date unavailable"}
                </span>
              </div>

              <div className="manage-card-footer">
                <span className={`manage-severity ${disaster.severity}`}>
                  {disaster.severity}
                </span>

                <div className="manage-card-actions">
                  <button
                    className="manage-edit-btn"
                    onClick={() => handleEdit(disaster)}
                    disabled={actionLoading === disaster._id}
                  >
                    <Pencil size={15} />
                    Edit
                  </button>

                  {disaster.status === "active" && (
                    <button
                      className="manage-resolve-btn"
                      onClick={() => handleResolve(disaster._id)}
                      disabled={actionLoading === disaster._id}
                    >
                      <CheckCircle size={15} />
                      Resolve
                    </button>
                  )}

                  <button
                    className="manage-delete-btn"
                    onClick={() => handleDelete(disaster._id)}
                    disabled={actionLoading === disaster._id}
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingDisaster && (
        <div className="manage-modal-overlay">
          <div className="manage-edit-modal">
            <div className="manage-modal-header">
              <div>
                <h2>Edit Disaster</h2>
                <p>Update disaster information below.</p>
              </div>

              <button
                className="manage-close-btn"
                onClick={closeEditForm}
                type="button"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdate}>
              <label>Disaster Title</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleFormChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleFormChange}
                rows={4}
                required
              />

              <label>Location</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleFormChange}
                required
              />

              <div className="manage-form-row">
                <div>
                  <label>Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleFormChange}
                  >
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

                <div>
                  <label>Severity</label>
                  <select
                    name="severity"
                    value={formData.severity}
                    onChange={handleFormChange}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>

              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleFormChange}
              >
                <option value="active">Active</option>
                <option value="resolved">Resolved</option>
                <option value="reported">Reported</option>
                <option value="rejected">Rejected</option>
              </select>

              <div className="manage-modal-actions">
                <button
                  type="button"
                  className="manage-cancel-btn"
                  onClick={closeEditForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="manage-save-btn"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageDisasters;
