
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addSession } from "../services/api";

function AddSession() {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [studyDate, setStudyDate] = useState("");
  const [duration, setDuration] = useState("");
  const [reminderTime, setReminderTime] = useState("");

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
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

    const sessionData = {
      subject,
      topic,
      studyDate,
      duration: Number(duration),
      reminderTime
    };

    try {
      setLoading(true);

      const result = await addSession(sessionData);

      if (result.message) {
        alert("Study session added successfully!");
        navigate("/dashboard");
      } else {
        alert(result.error || "Unable to add session");
      }
    } catch (error) {
      console.error("Add Session Error:", error);
      alert("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="session-container">
      <div className="session-card">
        <h1>Add Study Session</h1>

        <form onSubmit={handleSubmit}>
          <label>Subject</label>
          <input
            type="text"
            placeholder="Enter subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <label>Topic</label>
          <input
            type="text"
            placeholder="Enter topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <label>Study Date</label>
          <input
            type="date"
            value={studyDate}
            onChange={(e) => setStudyDate(e.target.value)}
          />

          <label>Duration (minutes)</label>
          <input
            type="number"
            min="1"
            placeholder="Enter duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />

          <label>Reminder Time</label>
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Session"}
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

export default AddSession;
