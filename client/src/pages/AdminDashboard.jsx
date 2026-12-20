
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Clock,
  CheckCircle,
  Activity,
  MapPin,
  CalendarDays,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [statistics, setStatistics] = useState({
    totalDisasters: 0,
    activeDisasters: 0,
    resolvedDisasters: 0,
  });

  const [pendingReports, setPendingReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState("");
  const [rejectingReportId, setRejectingReportId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsResponse, pendingResponse] = await Promise.all([
        api.get("/disasters/stats"),
        api.get("/disasters/pending"),
      ]);

      setStatistics(statsResponse.data.statistics);
      setPendingReports(pendingResponse.data.reports || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load admin dashboard. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      setActionLoading(id);
      setError("");
      setSuccessMessage("");

      await api.patch(`/disasters/${id}/approve`);

      setSuccessMessage("Disaster report approved successfully.");

      const [statsResponse, pendingResponse] = await Promise.all([
        api.get("/disasters/stats"),
        api.get("/disasters/pending"),
      ]);

      setStatistics(statsResponse.data.statistics);
      setPendingReports(pendingResponse.data.reports || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to approve disaster report."
      );
    } finally {
      setActionLoading("");
    }
  };

  const handleReject = async (id) => {
    if (!rejectionReason.trim()) {
      setError("Please enter a rejection reason.");
      return;
    }

    try {
      setActionLoading(id);
      setError("");
      setSuccessMessage("");

      await api.patch(`/disasters/${id}/reject`, {
        rejectionReason,
      });

      setSuccessMessage("Disaster report rejected successfully.");

      setRejectingReportId(null);
      setRejectionReason("");

      const [statsResponse, pendingResponse] = await Promise.all([
        api.get("/disasters/stats"),
        api.get("/disasters/pending"),
      ]);

      setStatistics(statsResponse.data.statistics);
      setPendingReports(pendingResponse.data.reports || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to reject disaster report."
      );
    } finally {
      setActionLoading("");
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const statCards = [
    {
      title: "Total Disasters",
      value: statistics.totalDisasters,
      icon: <AlertTriangle size={22} />,
      color: "blue",
    },
    {
      title: "Pending Reports",
      value: pendingReports.length,
      icon: <Clock size={22} />,
      color: "orange",
    },
    {
      title: "Active Disasters",
      value: statistics.activeDisasters,
      icon: <Activity size={22} />,
      color: "red",
    },
    {
      title: "Resolved Disasters",
      value: statistics.resolvedDisasters,
      icon: <CheckCircle size={22} />,
      color: "green",
    },
  ];

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-spinner"></div>
        <p>Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {successMessage && (
        <div className="admin-success-message">
          {successMessage}
        </div>
      )}

      <div className="admin-dashboard-header">
        <div>
          <span className="admin-eyebrow">RESQ ADMINISTRATION</span>
          <h1>Admin Dashboard</h1>
          <p>Monitor disaster reports and manage emergency information.</p>
        </div>

        <button
          className="admin-refresh-btn"
          onClick={fetchDashboardData}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="admin-error">
          {error}
          <button onClick={fetchDashboardData}>Try again</button>
        </div>
      )}

      <div className="admin-stats-grid">
        {statCards.map((card) => (
          <div className="admin-stat-card" key={card.title}>
            <div className={`admin-stat-icon ${card.color}`}>
              {card.icon}
            </div>

            <div>
              <p>{card.title}</p>
              <h2>{card.value ?? 0}</h2>
            </div>
          </div>
        ))}
      </div>

      <section className="admin-reports-section">
        <div className="admin-section-heading">
          <div>
            <h2>Pending Disaster Reports</h2>
            <p>Review reports submitted by registered users.</p>
          </div>

          <span className="pending-count">
            {pendingReports.length} Pending
          </span>
        </div>

        {pendingReports.length === 0 ? (
          <div className="admin-empty-state">
            <CheckCircle size={42} />
            <h3>All caught up!</h3>
            <p>There are no pending disaster reports right now.</p>
          </div>
        ) : (
          <div className="admin-reports-list">
            {pendingReports.map((report) => (
              <div className="admin-report-card" key={report._id}>
                <div className="admin-report-top">
                  <div>
                    <span className="report-type">
                      {report.type}
                    </span>
                    <h3>{report.title}</h3>
                  </div>

                  <span className="report-pending-badge">
                    Pending
                  </span>
                </div>

                <p className="admin-report-description">
                  {report.description}
                </p>

                <div className="admin-report-meta">
                  <span>
                    <MapPin size={15} />
                    {report.location}
                  </span>

                  <span>
                    <CalendarDays size={15} />
                    {new Date(report.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="admin-report-footer">
                  <div className="reporter-info">
                    <strong>
                      {report.reportedBy?.name || "Unknown reporter"}
                    </strong>
                    <span>
                      {report.reportedBy?.email || "No email available"}
                    </span>
                  </div>

                  <span
                    className={`severity-badge ${report.severity}`}
                  >
                    {report.severity}
                  </span>
                </div>

                {/* Approve and Reject Actions */}
                <div className="admin-report-actions">
                  <button
                    className="approve-report-btn"
                    onClick={() => handleApprove(report._id)}
                    disabled={actionLoading === report._id}
                  >
                    {actionLoading === report._id
                      ? "Processing..."
                      : "Approve"}
                  </button>

                  <button
                    className="reject-report-btn"
                    onClick={() => {
                      setRejectingReportId(report._id);
                      setRejectionReason("");
                      setError("");
                    }}
                    disabled={actionLoading === report._id}
                  >
                    Reject
                  </button>
                </div>

                {/* Rejection Reason Form */}
                {rejectingReportId === report._id && (
                  <div className="rejection-form">
                    <textarea
                      placeholder="Enter reason for rejecting this report..."
                      value={rejectionReason}
                      onChange={(e) =>
                        setRejectionReason(e.target.value)
                      }
                      rows={3}
                    />

                    <div className="rejection-form-actions">
                      <button
                        className="confirm-rejection-btn"
                        onClick={() => handleReject(report._id)}
                        disabled={actionLoading === report._id}
                      >
                        {actionLoading === report._id
                          ? "Processing..."
                          : "Confirm Rejection"}
                      </button>

                      <button
                        className="cancel-rejection-btn"
                        onClick={() => {
                          setRejectingReportId(null);
                          setRejectionReason("");
                          setError("");
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default AdminDashboard;
