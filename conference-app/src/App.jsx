import Welcome from './Pages/Welcome.jsx';
import Dashboard from './Pages/Dashboard.jsx';
import Login from './Pages/Login.jsx';
import SessionDetails from './Pages/SessionDetails.jsx';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/session/:id" element={<SessionDetails />} />
    </Routes>
  );
}
export default App;