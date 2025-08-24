"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:5000/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => {
        console.error(err);
        setMessage("Error fetching message");
      });
  }, []);
  return (
    <div>
      <h1>Welcome to my simple web app</h1>
      <p>testing api</p>
      <p>Get backend {message} </p>
    </div>
  );
}
