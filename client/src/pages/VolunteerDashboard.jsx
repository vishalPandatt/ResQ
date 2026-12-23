
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  HeartHandshake,
  ClipboardList,
  PlusCircle,
  ShieldCheck,
  RefreshCw,
  AlertCircle,
  MapPin,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import "./VolunteerDashboard.css";

function VolunteerDashboard() {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState(null);
  const [reports, setReports] = useState([]);
  const [totalReports, setTotalReports] = useState(0);

  const [loading, setLoading] = useState(true);
  const [reportsLoading, setReportsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reportsError, setReportsError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/volunteer/dashboard");

      if (!response.data.success) {
        throw new Error("Unable to load volunteer dashboard.");
      }

      setDashboard(response.data);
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

  const fetchReports = async () => {
    try {
      setReportsLoading(true);
      setReportsError("");

      const response = await api.get("/disasters/my-reports");

      if (!response.data.success) {
        throw new Error("Unable to load your reports.");
      }

      setReports(response.data.reports || []);
      setTotalReports(response.data.totalReports || 0);
    } catch (err) {
      setReportsError(
        err.response?.data?.message ||
        err.message ||
        "Unable to load your reports."
      );
    } finally {
      setReportsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
    fetchReports();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "reported":
        return "pending";
      case "active":
        return "active";
      case "resolved":
        return "resolved";
      case "rejected":
        return "rejected";
      default:
        return "unknown";
    }
  };

  if (loading) {
    return (
      <div className="volunteer-loading">
        <RefreshCw size={25} className="volunteer-spinner" />
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="volunteer-error">
        <AlertCircle size={25} />
        <h3>Unable to load dashboard</h3>
        <p>{error}</p>
        <button onClick={fetchDashboard}>
          <RefreshCw size={17} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <main className="volunteer-dashboard">
      <div className="volunteer-container">

        {/* WELCOME SECTION */}
        <section className="volunteer-welcome">
          <div>
            <span className="volunteer-eyebrow">
              VOLUNTEER PANEL
            </span>

            <h1>
              Welcome, {user?.name || "Volunteer"}!
            </h1>

            <p>
              Thank you for being part of ResQ.
              Your contribution helps build safer communities.
            </p>
          </div>

          <div className="volunteer-welcome-icon">
            <HeartHandshake size={45} />
          </div>
        </section>

        {/* DASHBOARD STATS */}
        <section className="volunteer-stats">
          <div className="volunteer-stat-card">
            <div className="volunteer-stat-icon">
              <ShieldCheck size={25} />
            </div>
            <div>
              <span>Account Role</span>
              <h3>{dashboard?.role || "Volunteer"}</h3>
            </div>
          </div>

          <div className="volunteer-stat-card">
            <div className="volunteer-stat-icon">
              <ClipboardList size={25} />
            </div>
            <div>
              <span>Total Reports Submitted</span>
              <h3>{totalReports}</h3>
            </div>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="volunteer-actions">
          <div className="volunteer-section-heading">
            <h2>Quick Actions</h2>
            <p>Choose what you would like to do next.</p>
          </div>

          <div className="volunteer-action-grid">
            <Link
              to="/report-disaster"
              className="volunteer-action-card"
            >
              <div className="volunteer-action-icon orange">
                <PlusCircle size={27} />
              </div>

              <h3>Report a Disaster</h3>
              <p>
                Submit information about a disaster in your area.
              </p>
            </Link>

            <Link
              to="/#alerts"
              className="volunteer-action-card"
            >
              <div className="volunteer-action-icon blue">
                <ShieldCheck size={27} />
              </div>

              <h3>View Disaster Alerts</h3>
              <p>
                Explore the latest disaster alerts on ResQ.
              </p>
            </Link>
          </div>
        </section>

        {/* MY DISASTER REPORTS */}
        <section className="volunteer-reports">
          <div className="volunteer-reports-heading">
            <div>
              <h2>My Disaster Reports</h2>
              <p>Track the reports you have submitted.</p>
            </div>

            <button
              className="volunteer-refresh-button"
              onClick={fetchReports}
              disabled={reportsLoading}
            >
              <RefreshCw
                size={16}
                className={reportsLoading ? "volunteer-spinner" : ""}
              />
              Refresh
            </button>
          </div>

          {reportsLoading ? (
            <div className="volunteer-reports-message">
              <RefreshCw size={22} className="volunteer-spinner" />
              <p>Loading your reports...</p>
            </div>
          ) : reportsError ? (
            <div className="volunteer-reports-message">
              <AlertCircle size={24} />
              <p>{reportsError}</p>
              <button onClick={fetchReports}>Try Again</button>
            </div>
          ) : reports.length === 0 ? (
            <div className="volunteer-reports-empty">
              <ClipboardList size={35} />
              <h3>No reports submitted yet</h3>
              <p>
                When you submit a disaster report, it will appear here.
              </p>
              <Link to="/report-disaster">
                Submit Your First Report
                <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="volunteer-report-list">
              {reports.map((report) => (
                <article
                  className="volunteer-report-card"
                  key={report._id}
                >
                  <div className="volunteer-report-top">
                    <div>
                      <span className="volunteer-report-type">
                        {report.type || "Other"}
                      </span>

                      <h3>{report.title}</h3>
                    </div>

                    <span
                      className={`volunteer-report-status ${getStatusClass(
                        report.status
                      )}`}
                    >
                      {report.status || "Unknown"}
                    </span>
                  </div>

                  <p className="volunteer-report-description">
                    {report.description}
                  </p>

                  <div className="volunteer-report-meta">
                    <span>
                      <MapPin size={15} />
                      {report.location || "Location unavailable"}
                    </span>

                    <span>
                      <CalendarDays size={15} />
                      {formatDate(report.createdAt)}
                    </span>
                  </div>

                  {report.status === "rejected" &&
                    report.rejectionReason && (
                      <div className="volunteer-rejection-reason">
                        <strong>Rejection reason:</strong>{" "}
                        {report.rejectionReason}
                      </div>
                    )}
                </article>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}

export default VolunteerDashboard;
