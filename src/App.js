import React, { useEffect, useState } from "react";

function App() {
  const [backendMsg, setBackendMsg] = useState("Loading...");

  useEffect(() => {
    // ⬇️ This is your placeholder backend URL
    const apiUrl = "https://example.com/api"; // <- Replace later with real backend URL

    // ⬇️ Uncomment when your backend is ready
    /*
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setBackendMsg(data.message))
      .catch((err) => {
        console.error("Error connecting to backend:", err);
        setBackendMsg("Error: Could not connect to backend.");
      });
    */

    // Simulated response while backend is not ready
    setTimeout(() => {
      setBackendMsg("Simulated backend message: Connected successfully!");
    }, 1000);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Hello from Amplify Frontend!</h1>
      <h2>Backend says: {backendMsg}</h2>
    </div>
  );
}

export default App;
