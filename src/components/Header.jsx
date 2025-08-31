import React from "react";
import "./Header.css";

export default function Header({ setSearch }) {
  return (
    <header className="header">
      <div className="logo">🎬 TamilFlix</div>
      <input
        type="text"
        placeholder="Search movies..."
        onChange={(e) => setSearch(e.target.value)}
      />
      <nav>
        <button>Sign In</button>
        <button>Register</button>
        <button className="subscribe">Subscribe</button>
      </nav>
    </header>
  );
}
