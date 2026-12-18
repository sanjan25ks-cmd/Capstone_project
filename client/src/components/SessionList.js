
function SessionList({ sessions = [] }) {
  return (
    <div className="session-list">
      <h3>Study Sessions</h3>

      {sessions.length === 0 ? (
        <p>No study sessions available.</p>
      ) : (
        sessions.map((session) => (
          <div key={session._id || session.id}>
            <h4>{session.subject}</h4>
            <p>{session.topic}</p>
            <p>Status: {session.status}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default SessionList;
