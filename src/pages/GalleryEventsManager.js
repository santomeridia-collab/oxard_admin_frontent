import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function GalleryEventsManager() {
  const [items, setItems] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const [form, setForm] = useState({
    image: "",
    title: "",
    description: "",
    date: "",
    location: "",
  });

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add / Update
  const handleSubmit = () => {
    if (editingIndex !== null) {
      const updated = [...items];
      updated[editingIndex] = form;
      setItems(updated);
      setEditingIndex(null);
    } else {
      setItems([...items, form]);
    }

    setForm({
      image: "",
      title: "",
      description: "",
      date: "",
      location: "",
    });
  };

  // Edit
  const handleEdit = (index) => {
    setForm(items[index]);
    setEditingIndex(index);
  };

  // Delete
  const handleDelete = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">
            Gallery & Events Manager
          </h1>

          {/* FORM */}
          <div className="bg-white p-6 rounded-xl shadow mb-6">
            <h2 className="font-semibold mb-4">
              {editingIndex !== null ? "Edit Item" : "Add Item"}
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                name="title"
                placeholder="Event / Image Title"
                className="border p-2"
                value={form.title}
                onChange={handleChange}
              />

              <input
                name="location"
                placeholder="Location"
                className="border p-2"
                value={form.location}
                onChange={handleChange}
              />

              <input
                name="date"
                type="date"
                className="border p-2"
                value={form.date}
                onChange={handleChange}
              />

              <input
                name="image"
                placeholder="Image URL"
                className="border p-2"
                value={form.image}
                onChange={handleChange}
              />

              <textarea
                name="description"
                placeholder="Description"
                className="border p-2 col-span-2"
                value={form.description}
                onChange={handleChange}
              />
            </div>

            {/* IMAGE PREVIEW */}
            {form.image && (
              <img
                src={form.image}
                alt={form.title || "preview"}
                className="h-32 mt-4 rounded"
              />
            )}

            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-6 py-2 mt-4 rounded"
            >
              {editingIndex !== null ? "Update" : "Add"} Item
            </button>
          </div>

          {/* LIST */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-4">All Gallery & Events</h2>

            {items.length === 0 && <p>No items added</p>}

            <div className="grid md:grid-cols-3 gap-4">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-4 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.title || "gallery item"}
                    className="h-40 w-full object-cover rounded mb-2"
                  />

                  <h3 className="font-bold">{item.title}</h3>

                  <p className="text-sm text-gray-500">
                    📍 {item.location}
                  </p>

                  <p className="text-sm text-gray-500">
                    📅 {item.date}
                  </p>

                  <p className="text-sm mt-2">{item.description}</p>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleEdit(index)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}