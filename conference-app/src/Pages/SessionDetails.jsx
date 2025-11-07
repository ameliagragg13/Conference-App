import './Dashboard.css';

function SessionDetails({ session, onEdit, onDelete, isAdmin }) {
  return (
    <div className="session-details">
      <h2 className="session-title">{session.title}</h2>
      <span className="session-category">{session.category}</span>
      <p className="session-time"><strong>Time:</strong> {session.time}</p>
      <p className="session-location"><strong>Location:</strong> {session.room}</p>
      <p className="session-description">{session.description}</p>
      
      {isAdmin && (
        <div className="session-actions">
          <button className="edit-session-button" onClick={onEdit}>
            Edit Session
          </button>
          <button className="delete-session-button" onClick={() => onDelete(session.id)}>
            Delete Session
          </button>
        </div>
      )}
    </div>
  );
}
export default SessionDetails;