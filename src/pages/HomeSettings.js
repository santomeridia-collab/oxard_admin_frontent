import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function HomeSettings() {
  const [form, setForm] = useState({
    hero: {
      title: "",
      subtitle: "",
      image: "",
    },
    welcome: {
      title: "",
      description: "",
      image: "",
    },
    stats: {
      experience: "",
      centers: "",
      students: "",
      courses: "",
    },
    whyChooseUs: [{ title: "", icon: "" }],
    process: [{ step: "", description: "" }],
    coursesSection: {
      title: "Explore Our Courses",
      show: true,
    },
  });

  // Handle input
  const handleChange = (section, field, value, index = null) => {
    if (index !== null) {
      const updated = [...form[section]];
      updated[index][field] = value;
      setForm({ ...form, [section]: updated });
    } else {
      setForm({
        ...form,
        [section]: {
          ...form[section],
          [field]: value,
        },
      });
    }
  };

  const addItem = (section, template) => {
    setForm({
      ...form,
      [section]: [...form[section], template],
    });
  };

  const removeItem = (section, index) => {
    const updated = form[section].filter((_, i) => i !== index);
    setForm({ ...form, [section]: updated });
  };

  const handleSubmit = () => {
    console.log(form);
    alert("Saved! Connect API next.");
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <div className="p-6 space-y-8">
          <h1 className="text-2xl font-bold">Home Page Settings</h1>

          {/* HERO */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-4">Hero Section</h2>

            <input
              className="w-full border p-2 mb-2"
              placeholder="Title"
              value={form.hero.title}
              onChange={(e) =>
                handleChange("hero", "title", e.target.value)
              }
            />

            <input
              className="w-full border p-2 mb-2"
              placeholder="Subtitle"
              value={form.hero.subtitle}
              onChange={(e) =>
                handleChange("hero", "subtitle", e.target.value)
              }
            />

            <input
              className="w-full border p-2 mb-2"
              placeholder="Image URL"
              value={form.hero.image}
              onChange={(e) =>
                handleChange("hero", "image", e.target.value)
              }
            />

            {form.hero.image && (
              <img
                src={form.hero.image}
                alt="preview"
                className="h-32 mt-2 rounded"
              />
            )}
          </div>

          {/* WELCOME */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-4">Welcome Section</h2>

            <input
              className="w-full border p-2 mb-2"
              placeholder="Title"
              value={form.welcome.title}
              onChange={(e) =>
                handleChange("welcome", "title", e.target.value)
              }
            />

            <textarea
              className="w-full border p-2 mb-2"
              placeholder="Description"
              value={form.welcome.description}
              onChange={(e) =>
                handleChange("welcome", "description", e.target.value)
              }
            />

            <input
              className="w-full border p-2"
              placeholder="Image URL"
              value={form.welcome.image}
              onChange={(e) =>
                handleChange("welcome", "image", e.target.value)
              }
            />

            {form.welcome.image && (
              <img
                src={form.welcome.image}
                alt="preview"
                className="h-32 mt-2 rounded"
              />
            )}
          </div>

          {/* STATS */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-4">Stats</h2>

            {Object.keys(form.stats).map((key) => (
              <input
                key={key}
                className="w-full border p-2 mb-2"
                placeholder={key}
                value={form.stats[key]}
                onChange={(e) =>
                  handleChange("stats", key, e.target.value)
                }
              />
            ))}
          </div>

          {/* WHY CHOOSE */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-4">Why Choose Us</h2>

            {form.whyChooseUs.map((item, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  className="border p-2 flex-1"
                  placeholder="Title"
                  value={item.title}
                  onChange={(e) =>
                    handleChange("whyChooseUs", "title", e.target.value, index)
                  }
                />

                <input
                  className="border p-2 flex-1"
                  placeholder="Icon"
                  value={item.icon}
                  onChange={(e) =>
                    handleChange("whyChooseUs", "icon", e.target.value, index)
                  }
                />

                <button
                  className="bg-red-500 text-white px-3"
                  onClick={() => removeItem("whyChooseUs", index)}
                >
                  X
                </button>
              </div>
            ))}

            <button
              className="bg-blue-500 text-white px-4 py-2"
              onClick={() =>
                addItem("whyChooseUs", { title: "", icon: "" })
              }
            >
              + Add
            </button>
          </div>

          {/* PROCESS */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-4">Process Steps</h2>

            {form.process.map((item, index) => (
              <div key={index} className="mb-2">
                <input
                  className="w-full border p-2 mb-1"
                  placeholder="Step"
                  value={item.step}
                  onChange={(e) =>
                    handleChange("process", "step", e.target.value, index)
                  }
                />

                <input
                  className="w-full border p-2"
                  placeholder="Description"
                  value={item.description}
                  onChange={(e) =>
                    handleChange("process", "description", e.target.value, index)
                  }
                />

                <button
                  className="bg-red-500 text-white px-3 mt-1"
                  onClick={() => removeItem("process", index)}
                >
                  Remove
                </button>
              </div>
            ))}

            <button
              className="bg-blue-500 text-white px-4 py-2"
              onClick={() =>
                addItem("process", { step: "", description: "" })
              }
            >
              + Add Step
            </button>
          </div>

          {/* COURSES SECTION CONTROL */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-4">Courses Section</h2>

            <input
              className="w-full border p-2 mb-2"
              placeholder="Section Title"
              value={form.coursesSection.title}
              onChange={(e) =>
                handleChange("coursesSection", "title", e.target.value)
              }
            />

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.coursesSection.show}
                onChange={(e) =>
                  handleChange("coursesSection", "show", e.target.checked)
                }
              />
              Show Courses Section
            </label>
          </div>

          {/* SAVE */}
          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white px-6 py-3 rounded-xl"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}