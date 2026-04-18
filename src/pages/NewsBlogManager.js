import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function NewsBlogManager() {
  const [posts, setPosts] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const [form, setForm] = useState({
    title: "",
    image: "",
    content: "",
    author: "",
    date: "",
    category: "news", // news or blog
  });

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add / Update
  const handleSubmit = () => {
    if (editingIndex !== null) {
      const updated = [...posts];
      updated[editingIndex] = form;
      setPosts(updated);
      setEditingIndex(null);
    } else {
      setPosts([...posts, form]);
    }

    setForm({
      title: "",
      image: "",
      content: "",
      author: "",
      date: "",
      category: "news",
    });
  };

  // Edit
  const handleEdit = (index) => {
    setForm(posts[index]);
    setEditingIndex(index);
  };

  // Delete
  const handleDelete = (index) => {
    const updated = posts.filter((_, i) => i !== index);
    setPosts(updated);
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">
            News / Blog Manager
          </h1>

          {/* FORM */}
          <div className="bg-white p-6 rounded-xl shadow mb-6">
            <h2 className="font-semibold mb-4">
              {editingIndex !== null ? "Edit Post" : "Add Post"}
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                name="title"
                placeholder="Title"
                className="border p-2"
                value={form.title}
                onChange={handleChange}
              />

              <input
                name="author"
                placeholder="Author"
                className="border p-2"
                value={form.author}
                onChange={handleChange}
              />

              <input
                name="date"
                type="date"
                className="border p-2"
                value={form.date}
                onChange={handleChange}
              />

              <select
                name="category"
                className="border p-2"
                value={form.category}
                onChange={handleChange}
              >
                <option value="news">News</option>
                <option value="blog">Blog</option>
              </select>

              <input
                name="image"
                placeholder="Image URL"
                className="border p-2 col-span-2"
                value={form.image}
                onChange={handleChange}
              />

              <textarea
                name="content"
                placeholder="Content"
                className="border p-2 col-span-2 h-32"
                value={form.content}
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
              {editingIndex !== null ? "Update" : "Add"} Post
            </button>
          </div>

          {/* POSTS LIST */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-4">All Posts</h2>

            {posts.length === 0 && <p>No posts added</p>}

            <div className="grid md:grid-cols-3 gap-4">
              {posts.map((post, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-4 shadow-sm"
                >
                  <img
                    src={post.image}
                    alt={post.title || "post image"}
                    className="h-40 w-full object-cover rounded mb-2"
                  />

                  <h3 className="font-bold">{post.title}</h3>

                  <p className="text-sm text-gray-500">
                    ✍ {post.author}
                  </p>

                  <p className="text-sm text-gray-500">
                    📅 {post.date}
                  </p>

                  <p className="text-sm text-blue-600">
                    {post.category.toUpperCase()}
                  </p>

                  <p className="text-sm mt-2 line-clamp-3">
                    {post.content}
                  </p>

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