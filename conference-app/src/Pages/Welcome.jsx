import React from 'react';
import { Link } from 'react-router-dom';
import './Welcome.css';

function Welcome() {
  return (
    <div className="welcome-container">
        <div className= "welcome-card">
        <h1 className="welcome-title">Welcome</h1>

        <p className = "welcome-subtitle">Your Conference Management Hub</p>

        <div className = "welcome-divider"></div>

        <div className = "welcome-buttons">
            <Link to ="/login" className="welcome-link">
                <button className = "btn-login">Log In</button>
            </Link>
        </div>
        <p className = "welcome-footer">Manage your conference sessions with ease.</p>
    </div>
    </div>
  );
}
export default Welcome;