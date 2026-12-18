
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  getAllSessions,
  deleteSession,
  updateSessionStatus
} from "../services/api";

function ViewSessions() {
  const navigate = useNavigate();

  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSessions = async () => {
    try {
      const result = await getAllSessions();
      setSessions(result.sessions || []);
    } catch (error) {
      alert(error.message || "Unable to load sessions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this session?"
    );

    if (!confirmDelete) return;

    try {
      await deleteSession(id);
      alert("Session deleted successfully!");
      fetchSessions();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateSessionStatus(id, status);
      fetchSessions();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (session) => {
    navigate("/edit-session", {
      state: { session }
    });
  };

  return (
    <div className="sessions-page">

      {/* Page Header */}
      <div className="sessions-header">
        <div>
          <span className="sessions-label">YOUR LEARNING JOURNEY</span>
          <h1>My Study Sessions</h1>
          <p>Organize your learning and track your progress.</p>
        </div>

        <button
          className="add-session-btn"
          onClick={() => navigate("/add-session")}
        >
          + Add New Session
        </button>
      </div>

      {/* Session Summary */}
      <div className="session-summary">
        <div className="summary-card">
          <span>Total Sessions</span>
          <h2>{sessions.length}</h2>
        </div>

        <div className="summary-card">
          <span>Completed</span>
          <h2>
            {sessions.filter(
              (session) => session.status === "Completed"
            ).length}
          </h2>
        </div>

        <div className="summary-card">
          <span>Pending</span>
          <h2>
            {sessions.filter(
              (session) => session.status === "Pending"
            ).length}
          </h2>
        </div>
      </div>

      {/* Session List */}
      <div className="sessions-content">

        <div className="sessions-title">
          <h2>All Sessions</h2>
          <span>{sessions.length} sessions</span>
        </div>

        {loading ? (
          <p className="sessions-message">Loading sessions...</p>
        ) : sessions.length === 0 ? (
          <div className="empty-sessions">
            <h2>No Study Sessions Yet</h2>
            <p>Start planning your learning journey today!</p>

            <button onClick={() => navigate("/add-session")}>
              Create Your First Session
            </button>
          </div>
        ) : (
          <div className="sessions-grid">

            {sessions.map((session) => (
              <div className="study-session-card" key={session._id}>

                <div className="session-card-top">
                  <div>
                    <span className="session-small-label">
                      STUDY SUBJECT
                    </span>

                    <h3>{session.subject}</h3>
                  </div>

                  <span
                    className={
                      session.status === "Completed"
                        ? "status-badge completed"
                        : "status-badge pending"
                    }
                  >
                    {session.status}
                  </span>
                </div>

                <div className="session-details">

                  <div className="session-detail">
                    <span>📚</span>
                    <div>
                      <small>Topic</small>
                      <p>{session.topic}</p>
                    </div>
                  </div>

                  <div className="session-detail">
                    <span>📅</span>
                    <div>
                      <small>Study Date</small>
                      <p>{formatDate(session.studyDate)}</p>
                    </div>
                  </div>

                  <div className="session-detail">
                    <span>⏱️</span>
                    <div>
                      <small>Duration</small>
                      <p>{session.duration} minutes</p>
                    </div>
                  </div>

                  <div className="session-detail">
                    <span>🔔</span>
                    <div>
                      <small>Reminder</small>
                      <p>{session.reminderTime || "Not set"}</p>
                    </div>
                  </div>

                </div>

                <div className="session-card-actions">

                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(session)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(session._id)}
                  >
                    Delete
                  </button>

                  <button
                    className="status-btn"
                    onClick={() =>
                      handleStatusChange(
                        session._id,
                        session.status === "Completed"
                          ? "Pending"
                          : "Completed"
                      )
                    }
                  >
                    {session.status === "Completed"
                      ? "Mark Pending"
                      : "Mark Completed"}
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}
      </div>

      <div className="sessions-footer">
        <button onClick={() => navigate("/dashboard")}>
          ← Back to Dashboard
        </button>
      </div>

    </div>
  );
}

export default ViewSessions;
