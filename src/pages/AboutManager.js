import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function AboutManager() {
  const [about, setAbout] = useState({
    title: "",
    subtitle: "",
    heading: "",
    description: "",
    mission: "",
    features: "",
    email: "",
    phone: "",
    address: "",
    images: [],
  });

  const [imageUrl, setImageUrl] = useState("");

  // Handle inputs
  const handleChange = (e) => {
    setAbout({ ...about, [e.target.name]: e.target.value });
  };

  // Add Image
  const addImage = () => {
    if (!imageUrl) return;
    setAbout({
      ...about,
      images: [...about.images, imageUrl],
    });
    setImageUrl("");
  };

  // Delete Image
  const deleteImage = (index) => {
    const updated = about.images.filter((_, i) => i !== index);
    setAbout({ ...about, images: updated });
  };

  return (
    <div className="flex bg-gradient-to-br from-slate-50 to-indigo-50/30 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <div className="p-6 md:p-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-700 to-purple-700 bg-clip-text text-transparent">
              About Page Manager
            </h1>
            <p className="text-slate-500 mt-1">
              Customize your about page content and gallery
            </p>
          </div>

          {/* FORM */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden">
            {/* Form Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
              <h2 className="text-white font-semibold text-lg">
                Page Content Editor
              </h2>
              <p className="text-indigo-100 text-sm">
                Fill in the details to update your about page
              </p>
            </div>

            <div className="p-6 space-y-6">
              {/* Basic Info Section */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Page Title
                  </label>
                  <input
                    name="title"
                    placeholder="e.g., About Us"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                    value={about.title}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Subtitle
                  </label>
                  <input
                    name="subtitle"
                    placeholder="e.g., Learn more about our story"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                    value={about.subtitle}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Main Heading */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Main Heading
                </label>
                <input
                  name="heading"
                  placeholder="Who We Are"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  value={about.heading}
                  onChange={handleChange}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Main Description
                </label>
                <textarea
                  name="description"
                  placeholder="Tell your story..."
                  rows="4"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"
                  value={about.description}
                  onChange={handleChange}
                />
              </div>

              {/* Mission */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Mission Statement
                </label>
                <textarea
                  name="mission"
                  placeholder="Our mission and vision..."
                  rows="3"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"
                  value={about.mission}
                  onChange={handleChange}
                />
              </div>

              {/* Features */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Features (comma separated)
                </label>
                <textarea
                  name="features"
                  placeholder="Feature 1, Feature 2, Feature 3"
                  rows="2"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"
                  value={about.features}
                  onChange={handleChange}
                />
                <p className="text-xs text-slate-400 mt-1">
                  Separate each feature with a comma
                </p>
              </div>

              {/* Contact Section */}
              <div className="bg-indigo-50/50 rounded-xl p-5">
                <h3 className="font-semibold text-indigo-800 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contact Information
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-indigo-600 mb-1">Email</label>
                    <input
                      name="email"
                      placeholder="contact@example.com"
                      className="w-full px-4 py-2 rounded-lg border border-indigo-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                      value={about.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-indigo-600 mb-1">Phone</label>
                    <input
                      name="phone"
                      placeholder="+1 234 567 890"
                      className="w-full px-4 py-2 rounded-lg border border-indigo-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                      value={about.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-indigo-600 mb-1">Address</label>
                    <input
                      name="address"
                      placeholder="123 Main St, City"
                      className="w-full px-4 py-2 rounded-lg border border-indigo-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                      value={about.address}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {/* IMAGE UPLOAD */}
              <div>
                <h3 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Gallery Images
                </h3>

                <div className="flex gap-3">
                  <input
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Enter image URL"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  />
                  <button
                    onClick={addImage}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add
                  </button>
                </div>

                {/* IMAGE PREVIEW */}
                {about.images.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-5">
                    {about.images.map((img, i) => (
                      <div key={i} className="relative group">
                        <div className="aspect-video rounded-xl overflow-hidden shadow-md bg-slate-100">
                          <img
                            src={img}
                            alt={`Gallery ${i + 1}`}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              e.target.src = "https://placehold.co/400x300?text=Invalid+URL";
                            }}
                          />
                        </div>
                        <button
                          onClick={() => deleteImage(i)}
                          className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white w-7 h-7 rounded-full flex items-center justify-center shadow-md transition-all opacity-0 group-hover:opacity-100"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-5 border-2 border-dashed border-slate-200 rounded-xl p-8 text-center">
                    <svg className="w-12 h-12 text-slate-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-slate-400">No images added yet. Add some gallery images above.</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <button className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium rounded-xl transition-all shadow-md hover:shadow-lg">
                  Save About Page
                </button>
                <button className="px-6 py-2.5 border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-slate-50 transition-all">
                  Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}