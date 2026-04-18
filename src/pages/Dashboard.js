import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function Dashboard() {
  const stats = [
    { title: "Total Courses", value: 24 },
    { title: "Total Students", value: 15000 },
    { title: "Categories", value: 8 },
    { title: "Instructors", value: 12 },
  ];

  const quickActions = [
    "Edit Hero Section",
    "Edit Welcome Section",
    "Manage Courses",
    "Manage Categories",
    "Upload Media",
  ];

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <div className="p-6">
          {/* Page Title */}
          <h1 className="text-2xl font-bold mb-6">
            Admin Dashboard
          </h1>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition"
              >
                <h3 className="text-gray-500 text-sm">
                  {item.title}
                </h3>
                <p className="text-2xl font-bold mt-2">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-2xl shadow mb-8">
            <h2 className="text-lg font-semibold mb-4">
              Quick Actions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quickActions.map((action, i) => (
                <button
                  key={i}
                  className="bg-blue-500 text-white py-3 rounded-xl hover:bg-blue-600 transition"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-semibold mb-4">
              Recent Activity
            </h2>

            <ul className="space-y-3">
              <li className="text-gray-600">
                ✅ Course "Web Development" updated
              </li>
              <li className="text-gray-600">
                ➕ New category added
              </li>
              <li className="text-gray-600">
                🧑‍🎓 New student enrolled
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}