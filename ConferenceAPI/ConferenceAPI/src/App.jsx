import { useState, useEffect } from 'react';
import { getSessions, login, logout, createSession, deleteSession } from './services/api';

function App() {
  const [sessions, setSessions] = useState([]);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  // Load sessions on mount
  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const data = await getSessions();
      setSessions(data);
    } catch (error) {
      console.error('Error loading sessions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (email, password) => {
    try {
      const data = await login(email, password);
      setUser(data.user);
      alert('Login successful!');
    } catch (error) {
      alert('Login failed: ' + error.message);
    }
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  const handleAddSession = async (sessionData) => {
    try {
      await createSession(sessionData);
      await loadSessions(); // Reload sessions
      setShowAddForm(false);
      alert('Session added successfully!');
    } catch (error) {
      alert('Failed to add session: ' + error.message);
    }
  };

  const handleDeleteSession = async (id) => {
    if (!confirm('Are you sure you want to delete this session?')) return;
    
    try {
      await deleteSession(id);
      await loadSessions(); // Reload sessions
      alert('Session deleted successfully!');
    } catch (error) {
      alert('Failed to delete session: ' + error.message);
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Conference Sessions</h1>
      
      {/* Login/Logout Section */}
      {!user ? (
        <div style={{ marginBottom: '20px' }}>
          <button onClick={() => handleLogin('admin@example.com', 'testing123')}>
            Login as Admin
          </button>
          <button onClick={() => handleLogin('user@example.com', 'testing123')} style={{ marginLeft: '10px' }}>
            Login as User
          </button>
        </div>
      ) : (
        <div style={{ marginBottom: '20px' }}>
          <span>Welcome, {user.username}!</span>
          <button onClick={handleLogout} style={{ marginLeft: '10px' }}>Logout</button>
          
          {user.isAdmin && (
            <button 
              onClick={() => setShowAddForm(!showAddForm)} 
              style={{ marginLeft: '10px' }}
            >
              {showAddForm ? 'Cancel' : 'Add Session'}
            </button>
          )}
        </div>
      )}

      {/* Add Session Form */}
      {showAddForm && user?.isAdmin && (
        <div style={{ 
          border: '1px solid #ccc', 
          padding: '20px', 
          marginBottom: '20px',
          borderRadius: '5px',
          backgroundColor: '#f9f9f9'
        }}>
          <h3>Add New Session</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            handleAddSession({
              title: formData.get('title'),
              room: formData.get('room'),
              time: formData.get('time'),
              category: formData.get('category'),
              description: formData.get('description')
            });
            e.target.reset();
          }}>
            <input name="title" placeholder="Title" required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />
            <input name="room" placeholder="Room" required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />
            <input name="time" placeholder="Time" required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />
            <input name="category" placeholder="Category" required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />
            <textarea name="description" placeholder="Description" required style={{ width: '100%', marginBottom: '10px', padding: '8px', minHeight: '100px' }} />
            <button type="submit">Add Session</button>
          </form>
        </div>
      )}

      {/* Sessions List */}
      <div>
        <h2>All Sessions</h2>
        {sessions.length === 0 ? (
          <p>No sessions available</p>
        ) : (
          sessions.map(session => (
            <div key={session.id} style={{ 
              border: '1px solid #ddd', 
              padding: '15px', 
              marginBottom: '15px',
              borderRadius: '5px',
              backgroundColor: '#fff'
            }}>
              <h3>{session.title}</h3>
              <p><strong>Room:</strong> {session.room} | <strong>Time:</strong> {session.time}</p>
              <p><strong>Category:</strong> {session.category}</p>
              <p>{session.description}</p>
              
              {user?.isAdmin && (
                <button 
                  onClick={() => handleDeleteSession(session.id)}
                  style={{ 
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    padding: '8px 15px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;