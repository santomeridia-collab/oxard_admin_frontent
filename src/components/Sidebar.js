import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-md min-h-screen p-5">
      <h2 className="text-xl font-bold mb-8">Admin Panel</h2>

      <nav className="space-y-4">
        <Link to="/" className="block hover:text-blue-500">
          Dashboard
        </Link>

        <Link to="/home-settings" className="block hover:text-blue-500">
          Home Settings
        </Link>
<Link to="/about-manager" className="block hover:text-blue-500">
          About Page
        </Link>
        <Link to="/courses" className="block hover:text-blue-500">
          Courses
        </Link>

        <Link to="/gallery-events" className="block hover:text-blue-500">
          Gallery & Events
        </Link>

        <Link to="/news-blog" className="block hover:text-blue-500">
          News & Blog
        </Link>
      </nav>
    </div>
  );
}