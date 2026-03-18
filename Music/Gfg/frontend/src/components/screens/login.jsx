import { useState } from "react";
import "../styles/login.css";
import { useNavigate } from "react-router-dom";



export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
    const navigate = useNavigate();


  const handleLogin = () => {
    if (email === "test" && password === "test@123") {
      alert("Login successful");
      navigate("/dashboard"); // Navigate to dashboard on successful login
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="logo-box">📊</div>

        <h2>Mini BI Dashboard</h2>
        <p className="subtitle">Welcome back! Please login to your account.</p>

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="text"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <div className="password-row">
            <label>Password</label>
            <span className="forgot">Forgot password?</span>
          </div>

          <input
            type="password"
            placeholder="******"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <div className="divider">OR</div>

        <button className="guest-btn">Continue as Guest</button>

        <p className="signup-text">
          Don't have an account? <span>Sign up for free</span>
        </p>
      </div>
    </div>
  );
}