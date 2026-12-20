
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  MapPin,
  CalendarDays,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import "./UserDashboard.css";

function UserDashboard() {
  const { user } = useAuth();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await api.get("/disasters/my-reports");

        if (response.data.success) {
          setReports(response.data.reports);
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your reports."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const totalReports = reports.length;
  const pendingReports = reports.filter(
    (report) => report.status === "reported"
  ).length;
  const approvedReports = reports.filter(
    (report) => report.status === "active"
  ).length;
  const rejectedReports = reports.filter(
    (report) => report.status === "rejected"
  ).length;

  const stats = [
    {
      title: "Total Reports",
      value: totalReports,
      icon: FileText,
      color: "blue",
    },
    {
      title: "Pending",
      value: pendingReports,
      icon: Clock,
      color: "orange",
    },
    {
      title: "Approved",
      value: approvedReports,
      icon: CheckCircle,
      color: "green",
    },
    {
      title: "Rejected",
      value: rejectedReports,
      icon: XCircle,
      color: "red",
    },
  ];

  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <div>
          <p className="dashboard-label">USER DASHBOARD</p>
          <h1>Welcome, {user?.name || "User"}!</h1>
          <p>Manage your disaster reports and stay informed.</p>
        </div>

        <Link to="/report-disaster" className="report-button">
          <Plus size={19} />
          Report Disaster
        </Link>
      </div>

      <div className="dashboard-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="dashboard-stat-card" key={stat.title}>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={23} />
              </div>

              <div>
                <p>{stat.title}</p>
                <h2>{loading ? "--" : stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <section className="reports-section">
        <div className="reports-heading">
          <div>
            <h2>My Disaster Reports</h2>
            <p>Track the status of disasters reported by you.</p>
          </div>
        </div>

        {loading ? (
          <div className="dashboard-message">
            <LoaderCircle className="loading-icon" />
            Loading your reports...
          </div>
        ) : error ? (
          <div className="dashboard-error">{error}</div>
        ) : reports.length === 0 ? (
          <div className="empty-reports">
            <FileText size={42} />
            <h3>No reports yet</h3>
            <p>You haven't submitted any disaster reports.</p>
            <Link to="/report-disaster" className="report-button">
              <Plus size={18} />
              Submit Your First Report
            </Link>
          </div>
        ) : (
          <div className="reports-list">
            {reports.map((report) => (
              <div className="user-report-card" key={report._id}>
                <div className="report-card-top">
                  <h3>{report.title}</h3>

                  <span
                    className={`report-status ${report.status}`}
                  >
                    {report.status}
                  </span>
                </div>

                <p className="report-description">
                  {report.description}
                </p>

                <div className="report-meta">
                  <span>
                    <MapPin size={15} />
                    {report.location}
                  </span>

                  <span>
                    <CalendarDays size={15} />
                    {new Date(report.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {report.rejectionReason && (
                  <p className="rejection-reason">
                    Reason: {report.rejectionReason}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default UserDashboard;
