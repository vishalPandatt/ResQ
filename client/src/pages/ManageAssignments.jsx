
import { useEffect, useState } from "react";
import {
  ClipboardList,
  Users,
  MapPin,
  RefreshCw,
  AlertCircle,
  PlusCircle,
  CheckCircle,
} from "lucide-react";

import api from "../services/api";
import "./ManageAssignments.css";

function ManageAssignments() {
  const [disasters, setDisasters] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const [activeFilter, setActiveFilter] = useState("all");

  const [formData, setFormData] = useState({
    disasterId: "",
    volunteerId: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [disasterRes, volunteerRes, assignmentRes] =
        await Promise.all([
          api.get("/disasters"),
          api.get("/admin/volunteers"),
          api.get("/assignments"),
        ]);

      const activeDisasters = (
        disasterRes.data.disasters || []
      ).filter((disaster) => disaster.status === "active");

      setDisasters(activeDisasters);
      setVolunteers(volunteerRes.data.volunteers || []);
      setAssignments(assignmentRes.data.assignments || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load assignment data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateAssignment = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      await api.post("/assignments", formData);

      setSuccess("Volunteer assigned successfully!");

      setFormData({
        disasterId: "",
        volunteerId: "",
        notes: "",
      });

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create assignment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusUpdate = async (assignmentId, status) => {
    try {
      setUpdatingId(assignmentId);
      setError("");
      setSuccess("");

      await api.patch(
        `/assignments/${assignmentId}/status`,
        { status }
      );

      setSuccess("Assignment status updated successfully.");

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update assignment."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredAssignments = assignments.filter((assignment) => {
    if (activeFilter === "all") return true;
    return assignment.status === activeFilter;
  });

  if (loading) {
    return (
      <div className="assignment-loading">
        <RefreshCw className="assignment-spinner" size={25} />
        <p>Loading assignments...</p>
      </div>
    );
  }

  return (
    <main className="manage-assignments">
      <div className="assignment-container">

        <div className="assignment-page-heading">
          <div>
            <span>ADMIN PANEL</span>
            <h1>Volunteer Assignments</h1>
            <p>Assign volunteers and monitor disaster response activities.</p>
          </div>

          <button onClick={fetchData} className="assignment-refresh">
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="assignment-alert error">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {success && (
          <div className="assignment-alert success">
            <CheckCircle size={18} />
            {success}
          </div>
        )}

        {/* ASSIGNMENT FORM */}
        <section className="assignment-form-section">
          <div className="assignment-section-heading">
            <PlusCircle size={23} />
            <div>
              <h2>Assign a Volunteer</h2>
              <p>Select a disaster and volunteer to create an assignment.</p>
            </div>
          </div>

          <form
            className="assignment-form"
            onSubmit={handleCreateAssignment}
          >
            <div className="assignment-form-grid">
              <div className="assignment-field">
                <label>Select Disaster</label>
                <select
                  name="disasterId"
                  value={formData.disasterId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose active disaster</option>
                  {disasters.map((disaster) => (
                    <option key={disaster._id} value={disaster._id}>
                      {disaster.title} - {disaster.location}
                    </option>
                  ))}
                </select>
              </div>

              <div className="assignment-field">
                <label>Select Volunteer</label>
                <select
                  name="volunteerId"
                  value={formData.volunteerId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose volunteer</option>
                  {volunteers.map((volunteer) => (
                    <option key={volunteer._id} value={volunteer._id}>
                      {volunteer.name} ({volunteer.email})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="assignment-field">
              <label>Task Instructions (Optional)</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Enter instructions for the volunteer..."
                rows="4"
              />
            </div>

            <button
              type="submit"
              className="assignment-submit"
              disabled={submitting}
            >
              <PlusCircle size={18} />
              {submitting ? "Assigning..." : "Assign Volunteer"}
            </button>
          </form>
        </section>

        {/* ASSIGNMENT LIST */}
        <section className="assignment-list-section">
          <div className="assignment-section-heading">
            <ClipboardList size={23} />
            <div>
              <h2>All Assignments</h2>
              <p>
                {filteredAssignments.length} of {assignments.length} assignments
              </p>
            </div>
          </div>

          {/* ASSIGNMENT FILTERS */}
          <div className="assignment-filters">
            {[
              { label: "All Assignments", value: "all" },
              { label: "Pending", value: "assigned" },
              { label: "In Progress", value: "in-progress" },
              { label: "Completed", value: "completed" },
            ].map((filter) => (
              <button
                key={filter.value}
                type="button"
                className={`assignment-filter-btn ${
                  activeFilter === filter.value ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
                <span>
                  {filter.value === "all"
                    ? assignments.length
                    : assignments.filter(
                        (assignment) => assignment.status === filter.value
                      ).length}
                </span>
              </button>
            ))}
          </div>

          {filteredAssignments.length === 0 ? (
            <div className="assignment-empty">
              <Users size={35} />
              <h3>No assignments found</h3>
              <p>
                {activeFilter === "all"
                  ? "New volunteer assignments will appear here."
                  : "There are no assignments with this status."}
              </p>
            </div>
          ) : (
            <div className="assignment-list">
              {filteredAssignments.map((assignment) => (
                <article
                  className="assignment-card"
                  key={assignment._id}
                >
                  <div className="assignment-card-top">
                    <div>
                      <span className="assignment-disaster-type">
                        {assignment.disaster?.type || "Disaster"}
                      </span>
                      <h3>
                        {assignment.disaster?.title || "Disaster unavailable"}
                      </h3>
                    </div>

                    <span
                      className={`assignment-status ${assignment.status}`}
                    >
                      {assignment.status}
                    </span>
                  </div>

                  <div className="assignment-details">
                    <p>
                      <Users size={16} />
                      {assignment.volunteer?.name || "Volunteer unavailable"}
                    </p>

                    <p>
                      <MapPin size={16} />
                      {assignment.disaster?.location || "Location unavailable"}
                    </p>
                  </div>

                  {assignment.notes && (
                    <p className="assignment-notes">
                      <strong>Instructions:</strong> {assignment.notes}
                    </p>
                  )}

                  <div className="assignment-card-footer">
                    <span>
                      Assigned:{" "}
                      {assignment.assignedAt
                        ? new Date(assignment.assignedAt).toLocaleDateString("en-IN")
                        : "Unavailable"}
                    </span>

                    <select
                      value={assignment.status}
                      disabled={updatingId === assignment._id}
                      onChange={(e) =>
                        handleStatusUpdate(assignment._id, e.target.value)
                      }
                    >
                      <option value="assigned">Assigned</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default ManageAssignments;
