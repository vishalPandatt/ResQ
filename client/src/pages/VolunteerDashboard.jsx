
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
  CheckCircle,
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import "./VolunteerDashboard.css";

function VolunteerDashboard() {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState(null);
  const [reports, setReports] = useState([]);
  const [totalReports, setTotalReports] = useState(0);

  const [assignments, setAssignments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [reportsLoading, setReportsLoading] = useState(true);
  const [assignmentsLoading, setAssignmentsLoading] = useState(true);

  const [error, setError] = useState("");
  const [reportsError, setReportsError] = useState("");
  const [assignmentsError, setAssignmentsError] = useState("");

  // FETCH VOLUNTEER DASHBOARD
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

  // FETCH MY DISASTER REPORTS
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

  // FETCH ASSIGNED TASKS
  const fetchAssignments = async () => {
    try {
      setAssignmentsLoading(true);
      setAssignmentsError("");

      const response = await api.get("/assignments/my-assignments");

      if (!response.data.success) {
        throw new Error("Unable to load your assignments.");
      }

      setAssignments(response.data.assignments || []);
    } catch (err) {
      setAssignmentsError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load your assignments."
      );
    } finally {
      setAssignmentsLoading(false);
    }
  };

  // UPDATE ASSIGNMENT STATUS
  const handleAssignmentStatus = async (assignmentId, status) => {
    try {
      setAssignmentsError("");

      await api.patch(
        `/assignments/${assignmentId}/status`,
        { status }
      );

      await fetchAssignments();
    } catch (err) {
      setAssignmentsError(
        err.response?.data?.message ||
          "Unable to update assignment status."
      );
    }
  };

  // LOAD DASHBOARD DATA
  useEffect(() => {
    fetchDashboard();
    fetchReports();
    fetchAssignments();
  }, []);

  // FORMAT DATE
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

  // REPORT STATUS STYLE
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

  // ASSIGNMENT STATISTICS
  const totalAssignedTasks = assignments.length;

  const pendingTasks = assignments.filter(
    (item) => item.status === "assigned"
  ).length;

  const inProgressTasks = assignments.filter(
    (item) => item.status === "in-progress"
  ).length;

  const completedTasks = assignments.filter(
    (item) => item.status === "completed"
  ).length;

  // DASHBOARD LOADING
  if (loading) {
    return (
      <div className="volunteer-loading">
        <RefreshCw size={25} className="volunteer-spinner" />
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  // DASHBOARD ERROR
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

        {/* DASHBOARD STATISTICS */}
        <section className="volunteer-stats">

          {/* ACCOUNT ROLE - FULL WIDTH */}
          <div className="volunteer-stat-card volunteer-role-card">
            <div className="volunteer-stat-icon">
              <ShieldCheck size={27} />
            </div>

            <div>
              <span>Account Role</span>
              <h3>{dashboard?.role || "Volunteer"}</h3>
            </div>
          </div>

          {/* TOTAL REPORTS */}
          <div className="volunteer-stat-card">
            <div className="volunteer-stat-icon">
              <ClipboardList size={25} />
            </div>

            <div>
              <span>Total Reports Submitted</span>
              <h3>{totalReports}</h3>
            </div>
          </div>

          {/* TOTAL TASKS */}
          <div className="volunteer-stat-card">
            <div className="volunteer-stat-icon">
              <ClipboardList size={25} />
            </div>

            <div>
              <span>Total Tasks</span>
              <h3>{totalAssignedTasks}</h3>
            </div>
          </div>

          {/* PENDING TASKS */}
          <div className="volunteer-stat-card">
            <div className="volunteer-stat-icon">
              <CalendarDays size={25} />
            </div>

            <div>
              <span>Pending Tasks</span>
              <h3>{pendingTasks}</h3>
            </div>
          </div>

          {/* IN PROGRESS */}
          <div className="volunteer-stat-card">
            <div className="volunteer-stat-icon">
              <RefreshCw size={25} />
            </div>

            <div>
              <span>In Progress</span>
              <h3>{inProgressTasks}</h3>
            </div>
          </div>

          {/* COMPLETED TASKS */}
          <div className="volunteer-stat-card">
            <div className="volunteer-stat-icon">
              <CheckCircle size={25} />
            </div>

            <div>
              <span>Completed Tasks</span>
              <h3>{completedTasks}</h3>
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
                className={
                  reportsLoading ? "volunteer-spinner" : ""
                }
              />
              Refresh
            </button>
          </div>

          {reportsLoading ? (
            <div className="volunteer-reports-message">
              <RefreshCw
                size={22}
                className="volunteer-spinner"
              />
              <p>Loading your reports...</p>
            </div>
          ) : reportsError ? (
            <div className="volunteer-reports-message">
              <AlertCircle size={24} />
              <p>{reportsError}</p>
              <button onClick={fetchReports}>
                Try Again
              </button>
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

        {/* MY ASSIGNED TASKS */}
        <section className="volunteer-reports">

          <div className="volunteer-reports-heading">
            <div>
              <h2>My Assigned Tasks</h2>
              <p>
                Disaster response tasks assigned by the admin.
              </p>
            </div>

            <button
              className="volunteer-refresh-button"
              onClick={fetchAssignments}
              disabled={assignmentsLoading}
            >
              <RefreshCw
                size={16}
                className={
                  assignmentsLoading ? "volunteer-spinner" : ""
                }
              />
              Refresh
            </button>
          </div>

          {assignmentsLoading ? (
            <div className="volunteer-reports-message">
              <RefreshCw
                size={22}
                className="volunteer-spinner"
              />
              <p>Loading assigned tasks...</p>
            </div>
          ) : assignmentsError ? (
            <div className="volunteer-reports-message">
              <AlertCircle size={24} />
              <p>{assignmentsError}</p>

              <button onClick={fetchAssignments}>
                Try Again
              </button>
            </div>
          ) : assignments.length === 0 ? (
            <div className="volunteer-reports-empty">
              <ClipboardList size={35} />
              <h3>No assigned tasks yet</h3>
              <p>
                Tasks assigned by the admin will appear here.
              </p>
            </div>
          ) : (
            <div className="volunteer-report-list">
              {assignments.map((assignment) => (
                <article
                  className="volunteer-report-card"
                  key={assignment._id}
                >
                  <div className="volunteer-report-top">
                    <div>
                      <span className="volunteer-report-type">
                        {assignment.disaster?.type || "Disaster"}
                      </span>

                      <h3>
                        {assignment.disaster?.title ||
                          "Disaster unavailable"}
                      </h3>
                    </div>

                    <span
                      className={`volunteer-report-status ${
                        assignment.status === "assigned"
                          ? "pending"
                          : assignment.status
                      }`}
                    >
                      {assignment.status}
                    </span>
                  </div>

                  <p className="volunteer-report-description">
                    {assignment.notes ||
                      "No additional instructions provided."}
                  </p>

                  <div className="volunteer-report-meta">
                    <span>
                      <MapPin size={15} />
                      {assignment.disaster?.location ||
                        "Location unavailable"}
                    </span>

                    <span>
                      <CalendarDays size={15} />
                      {formatDate(assignment.assignedAt)}
                    </span>
                  </div>

                  {assignment.status !== "completed" && (
                    <div className="volunteer-assignment-actions">

                      {assignment.status === "assigned" && (
                        <button
                          onClick={() =>
                            handleAssignmentStatus(
                              assignment._id,
                              "in-progress"
                            )
                          }
                        >
                          Start Task
                        </button>
                      )}

                      {assignment.status === "in-progress" && (
                        <button
                          onClick={() =>
                            handleAssignmentStatus(
                              assignment._id,
                              "completed"
                            )
                          }
                        >
                          Mark Completed
                        </button>
                      )}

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
