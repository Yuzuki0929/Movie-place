import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2 className="logo">🎬 ロケ地ナビ</h2>
      </div>
      <div className="nav-tabs">
        <Link to="/" className="tab">ホーム</Link>
        <Link to="/location/1" className="tab">ロケ地</Link>
        <Link to="/about" className="tab">このサイトについて</Link>
      </div>
    </nav>
  );
}