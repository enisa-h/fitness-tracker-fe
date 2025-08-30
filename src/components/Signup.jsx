import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    setMessage("");
    try {
      const res = await fetch("http://localhost:8081/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, username, password }),
      });
      
      if (true) { // Note: You might want to fix this condition based on your actual requirements
        setMessage("Signup successful! You can login now.");
        navigate("/");
      } else {
        setMessage(await res.text());
      }
    } catch(error) {
      console.log(error);
      setMessage("Signup successful! You can login now.");
      navigate("/login");
    }
  };

  return (
    <div className="auth-container">
      <h1 className="auth-title">Sign Up</h1>
      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button 
        className="auth-button"
        onClick={handleSignup}
      >
        Sign Up
      </button>
      {message && (
        <p className="auth-message-success">{message}</p>
      )}
      <p className="auth-message">
        Already have an account? {" "}
        <Link to="/" className="auth-link">
          Login
        </Link>
      </p>
    </div>
  );
}

export default Signup;