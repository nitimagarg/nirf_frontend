// src/components/TableauEmbed.jsx
import { useEffect, useState } from "react";

export default function TableauEmbed({ src, height = "600px" }) {
  const [token, setToken] = useState(null);

  useEffect(() => {
    async function fetchToken() {
      const res = await fetch("http://localhost:8000/api/session_token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_email: "bsaurabh719@gmail.com"
        })
      });

      const data = await res.json();
      setToken(data.token);
    }

    fetchToken();
  }, []);

  if (!token) return <div>Loading Tableau Dashboard...</div>;

  return (
    <div className="card" style={{ padding: 12 }}>
      <tableau-viz
        src={src}
        token={token}
        width="100%"
        height={height}
        hide-tabs
        toolbar="bottom"
      />
    </div>
  );
}
