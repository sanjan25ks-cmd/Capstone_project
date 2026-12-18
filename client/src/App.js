
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import AddSession from "./components/AddSession";
import EditSession from "./components/EditSession";
import ViewSessions from "./components/ViewSessions";

import "./App.css";

function Home() {
  return (
    <div className="hero">
      <h1>Welcome to Smart Study Planner</h1>

      <p>
        Plan your day. Track your progress. Achieve your goals!
      </p>

      <div>
        <Link to="/login">
          <button>Login</button>
        </Link>

        <Link to="/register">
          <button>Get Started</button>
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        {/* Navigation Bar */}
        <nav className="navbar">
          <h2>Smart Study Planner</h2>

          <div>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/view-sessions">Sessions</Link>
          </div>
        </nav>

        {/* Application Routes */}
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/add-session" element={<AddSession />} />

          <Route path="/edit-session" element={<EditSession />} />

          <Route path="/view-sessions" element={<ViewSessions />} />

          <Route
            path="*"
            element={
              <div className="container">
                <h1>404 - Page Not Found</h1>
                <Link to="/">Go to Home</Link>
              </div>
            }
          />

        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
