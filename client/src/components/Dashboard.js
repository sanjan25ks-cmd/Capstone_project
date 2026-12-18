
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import SessionList from "./SessionList";
import ProgressCard from "./ProgressCard";

import {
  getAllSessions,
  deleteSession,
  updateSessionStatus,
  getReminders
} from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const [sessions, setSessions] = useState([]);

  const [reminders, setReminders] = useState({
    dueToday: [],
    overdue: [],
    upcoming: []
  });

  const [loading, setLoading] = useState(true);

  // Fetch all study sessions
  const fetchSessions = async () => {
    try {
      const result = await getAllSessions();
      setSessions(result.sessions || []);
    } catch (error) {
      console.log("Session Error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch reminders
  const fetchReminders = async () => {
    try {
      const result = await getReminders();

      setReminders({
        dueToday: result.dueToday || [],
        overdue: result.overdue || [],
        upcoming: result.upcoming || []
      });
    } catch (error) {
      console.log("Reminder Error:", error.message);
    }
  };

  useEffect(() => {
    fetchSessions();
    fetchReminders();
  }, []);

  // Delete session
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this session?"
    );

    if (!confirmDelete) return;

    try {
      await deleteSession(id);
      fetchSessions();
      fetchReminders();
      alert("Session deleted successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  // Update session status
  const handleStatusChange = async (id, status) => {
    try {
      await updateSessionStatus(id, status);
      fetchSessions();
      fetchReminders();
    } catch (error) {
      alert(error.message);
    }
  };

  // Calculate progress
  const totalSessions = sessions.length;

  const completedSessions = sessions.filter(
    (session) => session.status === "Completed"
  );

  const pendingSessions = sessions.filter(
    (session) => session.status === "Pending"
  );

  const completedMinutes = completedSessions.reduce(
    (total, session) => total + Number(session.duration || 0),
    0
  );

  const progressPercentage =
    totalSessions === 0
      ? 0
      : Math.round((completedSessions.length / totalSessions) * 100);

  // Format date
  const formatDate = (date) => {
    if (!date) return "Date not available";

    return new Date(date).toLocaleDateString("en-IN");
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Reminder group
  const ReminderGroup = ({ title, items, message }) => (
    <div className="reminder-group">
      <h3>{title}</h3>

      {items.length === 0 ? (
        <p>{message}</p>
      ) : (
        items.map((item) => (
          <div className="reminder-item" key={item._id}>
            <h4>{item.subject}</h4>
            <p>Topic: {item.topic}</p>
            <p>Date: {formatDate(item.studyDate)}</p>
            <p>Reminder Time: {item.reminderTime || "Not set"}</p>
            <p>Status: {item.status}</p>
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">
        <div>
          <h1>Welcome to Smart Study Planner!</h1>
          <p>Plan your study and achieve your goals.</p>
        </div>

        <button onClick={handleLogout}>Logout</button>
      </div>

      {/* Dashboard buttons */}
      <div className="dashboard-actions">
        <button onClick={() => navigate("/add-session")}>
          + Add New Session
        </button>

        <button onClick={() => navigate("/view-sessions")}>
          View All Sessions
        </button>
      </div>

      {/* Progress cards */}
      <div className="progress-container">
        <ProgressCard
          title="Total Sessions"
          value={totalSessions}
          description="All study sessions"
        />

        <ProgressCard
          title="Completed"
          value={completedSessions.length}
          description="Completed sessions"
        />

        <ProgressCard
          title="Pending"
          value={pendingSessions.length}
          description="Sessions remaining"
        />

        <ProgressCard
          title="Study Time"
          value={`${completedMinutes} min`}
          description="Total completed study time"
        />
      </div>

      {/* Daily progress */}
      <div className="daily-progress">
        <h2>Study Progress</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>

        <p>{progressPercentage}% Completed</p>
      </div>

      {/* Reminder section */}
      <div className="reminder-section">
        <h2>Study Reminders 🔔</h2>

        <ReminderGroup
          title="Due Today"
          items={reminders.dueToday}
          message="No reminders due today."
        />

        <ReminderGroup
          title="Overdue"
          items={reminders.overdue}
          message="No overdue reminders."
        />

        <ReminderGroup
          title="Upcoming"
          items={reminders.upcoming}
          message="No upcoming reminders."
        />
      </div>

      {/* All sessions */}
      <div className="dashboard-sessions">
        <h2>My Study Sessions</h2>

        {loading ? (
          <p>Loading sessions...</p>
        ) : (
          <SessionList
            sessions={sessions}
            onEdit={(session) =>
              navigate("/edit-session", { state: { session } })
            }
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        )}
      </div>

    </div>
  );
}

export default Dashboard;
