import React from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api.js';

function Login() {

    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const data = await login(username, password);
            localStorage.setItem('user', JSON.stringify(data.user));
            navigate('/dashboard');
        } catch (err) {
            setError('Invalid username or password');
        } 
    };

  return (
    <div className= "login-container">
        <div className = "login-card">
            <h1 className="login-title">Log In</h1>
            {error && <div className="login-error">{error}</div>}

            <form className = "login-form" onSubmit={handleSubmit}>

                <div className = "form-group">
                    <label className = "form-label" htmlFor="username">Username:</label>
                    <input 
                        type="text" 
                        id="username" 
                        className="form-input" 
                        placeholder="Enter your username"
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        required 
                    />
                </div>
                <div className = "form-group">
                    <label className = "form-label" htmlFor="password">Password:</label>
                    <input
                        id = "password"
                        type="password"
                        className="form-input"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn-login-submit">Log In</button>
            </form>
    </div>
    </div>
  );
}
export default Login;