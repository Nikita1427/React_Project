import React, { useState, useEffect } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState("");

  // Check token on page reload
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setIsLoggedIn(true);
      setToken(savedToken);
    }
  }, []);

  // Handle login
  const handleLogin = () => {
    // Hardcoded credentials
    if (username === "admin" && password === "1234") {
      const fakeToken = "FAKE_JWT_TOKEN_123456"; // This simulates a real JWT
      localStorage.setItem("token", fakeToken);
      setToken(fakeToken);
      setIsLoggedIn(true);
      console.log("JWT Token:", fakeToken); // See token in console
    } else {
      alert("Invalid username or password");
    }
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUsername("");
    setPassword("");
    setIsLoggedIn(false);
    setToken("");
  };

  return (
    <div style={{ padding: 40 }}>
      {!isLoggedIn ? (
        <>
          <h2>Login</h2>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <br /><br />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br /><br />
          <button onClick={handleLogin}>Login</button>
        </>
      ) : (
        <>
          <h2>Welcome 🎉</h2>
          <p>You are logged in!</p>
          <p>
            Your JWT token: <code>{token}</code>
          </p>
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </div>
  );
}

export default Login;