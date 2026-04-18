import React from "react";

export default function Header() {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="font-semibold text-lg">
        Welcome Admin 👋
      </h1>

      <button className="bg-red-500 text-white px-4 py-2 rounded-lg">
        Logout
      </button>
    </div>
  );
}