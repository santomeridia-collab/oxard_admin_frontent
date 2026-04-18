import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function CourseManager() {
  const [courses, setCourses] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const [form, setForm] = useState({
  title: "",
  category: "",
  price: "",
  image: "",
  description: "",
  longDescription: "",
  duration: "",
  studyMode: "",
  certification: "",
  intakeDates: "",
  instructorName: "",
  instructorBio: "",
  instructorImage: "",
});

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update course
  const handleSubmit = () => {
  const formattedCourse = {
    ...form,
    instructor: {
      name: form.instructorName,
      bio: form.instructorBio,
      photo: form.instructorImage,
    },
  };

  if (editingIndex !== null) {
    const updated = [...courses];
    updated[editingIndex] = formattedCourse;
    setCourses(updated);
    setEditingIndex(null);
  } else {
    setCourses([...courses, formattedCourse]);
  }

  setForm({
    title: "",
    category: "",
    price: "",
    image: "",
    description: "",
    longDescription: "",
    duration: "",
    studyMode: "",
    certification: "",
    intakeDates: "",
    instructorName: "",
    instructorBio: "",
    instructorImage: "",
  });
};

  // Edit
  const handleEdit = (index) => {
    setForm(courses[index]);
    setEditingIndex(index);
  };

  // Delete
  const handleDelete = (index) => {
    const updated = courses.filter((_, i) => i !== index);
    setCourses(updated);
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">Course Manager</h1>

          {/* FORM */}
          <div className="bg-white p-6 rounded-xl shadow mb-6">
            <h2 className="font-semibold mb-4">
              {editingIndex !== null ? "Edit Course" : "Add Course"}
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                name="title"
                placeholder="Course Title"
                className="border p-2"
                value={form.title}
                onChange={handleChange}
              />

              <input
                name="category"
                placeholder="Category"
                className="border p-2"
                value={form.category}
                onChange={handleChange}
              />

              <input
                name="price"
                placeholder="Price"
                className="border p-2"
                value={form.price}
                onChange={handleChange}
              />

              <input
                name="image"
                placeholder="Image URL"
                className="border p-2"
                value={form.image}
                onChange={handleChange}
              />

              <input
                name="intakeDates"
                placeholder="Intake Dates"
                className="border p-2 col-span-2"
                value={form.intakeDates}
                onChange={handleChange}
              />

              <textarea
                name="description"
                placeholder="Description"
                className="border p-2 col-span-2"
                value={form.description}
                onChange={handleChange}
                          />
                          <input
  name="duration"
  placeholder="Duration (e.g. 3 Months)"
  className="border p-2"
  value={form.duration}
  onChange={handleChange}
/>

<input
  name="studyMode"
  placeholder="Study Mode (Online/Offline)"
  className="border p-2"
  value={form.studyMode}
  onChange={handleChange}
/>

<input
  name="certification"
  placeholder="Certification (Yes/No)"
  className="border p-2"
  value={form.certification}
  onChange={handleChange}
/>

<textarea
  name="longDescription"
  placeholder="Full Course Description"
  className="border p-2 col-span-2"
  value={form.longDescription}
  onChange={handleChange}
                          />
                          <input
  name="instructorName"
  placeholder="Instructor Name"
  className="border p-2"
  value={form.instructorName}
  onChange={handleChange}
/>

<input
  name="instructorImage"
  placeholder="Instructor Image URL"
  className="border p-2"
  value={form.instructorImage}
  onChange={handleChange}
/>

<textarea
  name="instructorBio"
  placeholder="Instructor Bio"
  className="border p-2 col-span-2"
  value={form.instructorBio}
  onChange={handleChange}
/>
            </div>

            {form.image && (
              <img
                src={form.image}
                alt="preview"
                className="h-32 mt-4 rounded"
              />
            )}

            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-6 py-2 mt-4 rounded"
            >
              {editingIndex !== null ? "Update" : "Add"} Course
            </button>
          </div>

          {/* COURSE LIST */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-4">All Courses</h2>

            {courses.length === 0 && <p>No courses added</p>}

            <div className="grid md:grid-cols-3 gap-4">
              {courses.map((course, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-4 shadow-sm"
                >
                  <img
                    src={course.image}
                    alt=""
                    className="h-40 w-full object-cover rounded mb-2"
                  />

                  <h3 className="font-bold">{course.title}</h3>
                  <p className="text-sm text-gray-500">
                    {course.category}
                  </p>
                  <p className="text-green-600 font-semibold">
                    ₹{course.price}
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