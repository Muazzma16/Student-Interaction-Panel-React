import React, { useState, useEffect } from "react";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const [clicks, setClicks] = useState(0);

  const [theme, setTheme] = useState("light");

  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  // Styles based on theme
  const style = {
    backgroundColor: theme === "light" ? "#ffffff" : "#333333",
    color: theme === "light" ? "#000000" : "#ffffff",
    minHeight: "100vh",
    padding: "20px"
  };

  return (
    <div style={style}>
      <h1>Student Interaction Panel</h1>

      {/* Login Status Section */}
      <h2>{loggedIn ? "User Logged In" : "User Logged Out"}</h2>
      <button onClick={() => setLoggedIn(!loggedIn)}>
        {loggedIn ? "Logout" : "Login"}
      </button>

      <hr />

      {/* Click Counter */}
      <h2>Total Clicks: {clicks}</h2>
      <button onClick={() => setClicks(clicks + 1)}>Click Me</button>

      <hr />

      {/* Theme Switcher */}
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Switch Theme
      </button>

      <hr />

      {/* Feedback Input */}
      <h2>Feedback</h2>
      <input
        type="text"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Enter feedback"
      />
      <p>Your Feedback: {feedback}</p>
    </div>
  );
}

export default App;