import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import SessionDetails from './SessionDetails';
import EditSessionForm from './EditSessionForm';
import AddSessionForm from './AddSessionForm';
import { getSessions, logout, deleteSession, updateSession, createSession } from '../services/api';

function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [selectedSession, setSelectedSession] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(storedUser));
    
    loadSessions();
  }, [navigate]);

  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem('sessions', JSON.stringify(sessions));
    }
  }, [sessions]);


  const loadSessions = async () => {
    try {
      const data = await getSessions();
      setSessions(data);
    } catch (error) {
      console.error('Error loading sessions:', error);
      const savedSessions = localStorage.getItem('sessions');
      if (savedSessions) {
        setSessions(JSON.parse(savedSessions));
      }
    } finally {
      setIsLoading(false);
    }
  };
  const handleLogout = () => {
    logout();
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleViewDetails = (session) => {
    setSelectedSession(session);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedSession(null);
    setIsEditing(false);
    setIsAdding(false);
  };

  function handleEdit() {
    setIsEditing(true);
  }

  async function handleEditSession(updatedSession) {
    try {
      await updateSession(updatedSession.id, updatedSession);
      
      setSessions(prevSessions =>
        prevSessions.map(session =>
          session.id === updatedSession.id ? updatedSession : session
        )
      );
      setIsEditing(false);
      handleCloseModal();
      alert("Session updated successfully!");
    } catch (error) {
      console.error('Error updating session:', error);
      alert("Failed to update session. Please try again.");
    }
  }

  async function handleDelete(sessionId) {
  if (!window.confirm("Are you sure you want to delete this session?")) {
    return; 
  }

  try {
    await deleteSession(sessionId);
    
    setSessions(prevSessions =>
      prevSessions.filter(session => session.id !== sessionId)
    );

    handleCloseModal();
    alert("Session deleted successfully!");
    
  } catch (error) {
    console.error('Error deleting session:', error);
    alert("Failed to delete session. Please try again.");
  }
}

  function handleOpenAddSession() {
    setIsAdding(true);
    setIsModalOpen(true);
  }

 async function handleAddNewSession(newSessionData) {
  try {
    const newSession = await createSession(newSessionData);

    setSessions(prevSessions => [...prevSessions, newSessionData]);
    
    setIsAdding(false);
    handleCloseModal();
    alert("Session added successfully!");
  } catch (error) {
    console.error('Error adding session:', error);
    alert("Failed to add session. Please try again.");
  }
}

  if (isLoading) {
    return <div className="loading-message">Loading sessions...</div>;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Conference Dashboard</h1>
        <br />
        <div className="dashboard-user-info">
          {user && <span className="dashboard-username">Welcome, {user.username}!</span>}
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </header>
      <div className="dashboard-content">
        
        {/* Admin Actions */}
        {user?.isAdmin && (
          <div className="dashboard-actions">
            <button className="btn-add-session" onClick={handleOpenAddSession}>
              + Add New Session
            </button>
          </div>
        )}

        <div className="sessions-grid">
          {sessions.length === 0 ? (
            <p>No sessions available</p>
          ) : (
            sessions.map((session) => (
              <div key={session.id} className="session-card">
                <h3 className="session-card-title">{session.title}</h3>
                
                <span className="session-category">{session.category}</span>
                
                <div className="session-card-info">
                </div>
                <button
                  className="btn-view-details"
                  onClick={() => handleViewDetails(session)}
                >
                  View Details
                </button>
              </div>
            ))
          )}
        </div>
      </div>
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-button" onClick={handleCloseModal}>
              X
            </button>

            {isAdding ? (
              <AddSessionForm
                onAdd={handleAddNewSession}
                onCancel={handleCloseModal}
              />
            ) : isEditing ? (
              <EditSessionForm
                session={selectedSession}
                onSave={handleEditSession}
                onCancel={() => setIsEditing(false)}
              />
            ) : (
              <SessionDetails
                session={selectedSession}
                onEdit={handleEdit}
                onDelete={handleDelete}
                isAdmin={user?.isAdmin}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;