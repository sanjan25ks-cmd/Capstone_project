
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { updateSession } from "../services/api";

function EditSession() {
  const location = useLocation();
  const navigate = useNavigate();

  const session = location.state?.session;

  const [subject, setSubject] = useState(session?.subject || "");
  const [topic, setTopic] = useState(session?.topic || "");
  const [studyDate, setStudyDate] = useState(
    session?.studyDate
      ? new Date(session.studyDate).toLocaleDateString("en-CA")
      : ""
  );
  const [duration, setDuration] = useState(session?.duration || "");
  const [reminderTime, setReminderTime] = useState(
    session?.reminderTime || ""
  );
  const [loading, setLoading] = useState(false);

  if (!session) {
    return (
      <div className="edit-container">
        <div className="edit-card">
          <h2>Session not found</h2>
          <button onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (
      !subject.trim() ||
      !topic.trim() ||
      !studyDate ||
      !duration ||
      !reminderTime
    ) {
      alert("Please fill all fields");
      return;
    }

    if (Number(duration) <= 0) {
      alert("Duration must be greater than 0");
      return;
    }

    const updatedData = {
      subject,
      topic,
      studyDate,
      duration: Number(duration),
      reminderTime
    };

    try {
      setLoading(true);

      const result = await updateSession(session._id, updatedData);

      if (result.message) {
        alert("Study session updated successfully!");
        navigate("/dashboard");
      } else {
        alert(result.error || "Unable to update session");
      }
    } catch (error) {
      console.error("Update Session Error:", error);
      alert("Unable to update session");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-container">
      <div className="edit-card">
        <h1>Edit Study Session</h1>
        <p>Update your study plan</p>

        <form onSubmit={handleUpdate}>
          <label>Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />

          <label>Topic</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />

          <label>Study Date</label>
          <input
            type="date"
            value={studyDate}
            onChange={(e) => setStudyDate(e.target.value)}
            required
          />

          <label>Duration (minutes)</label>
          <input
            type="number"
            min="1"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
          />

          <label>Reminder Time</label>
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update Session"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditSession;
