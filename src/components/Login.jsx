import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (u) => u.username === username && u.password === password
    );

    if (validUser) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", validUser.username);
      localStorage.setItem("role", validUser.role);

      if (validUser.role === "admin") {
        navigate("/products1");
      } else {
        navigate("/products1");
      }
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <>
      <Header />
      <div className="login-container">
        <div className="login-form">
          <h2>Login</h2>

          <input
            type="text"
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>

          <p>
            New user? <Link to="/signup">Register here</Link>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Login;
