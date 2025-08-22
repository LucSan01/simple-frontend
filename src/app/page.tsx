// import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("https://simple-ltu6.onrender.com/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message)).catch(err=>{
        console.error(err);
        setMessage('Error fetching message')
        
      });
  });
  return (
    <div>
      <h1>Welcome to my simple web app</h1>
      <p>testing api</p>
      <p>Get backend {message} </p>
    </div>
  );
}
