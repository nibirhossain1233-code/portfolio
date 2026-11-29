
"use client";

import { useState } from "react";
import {
  MdOutlineSave,
  MdOutlineImage,
  MdOutlinePerson,
  MdOutlineWork,
  MdOutlineEdit,
} from "react-icons/md";

const AboutManagement = () => {
  const [aboutData, setAboutData] = useState({
    title: "About Me",
    subtitle: "A Little Bit About Myself",
    description:
      "I am a passionate web developer who loves building modern, responsive, and user-friendly websites. I enjoy learning new technologies and solving problems through coding.",
    experience: "2",
    completedProjects: "15",
  });

  const [aboutImage, setAboutImage] = useState(null);
  const [message, setMessage] = useState("");

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setAboutData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle Image Change
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setAboutImage(file);
    }
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // API integration will be added later
    console.log("About Data:", aboutData);
    console.log("About Image:", aboutImage);

    setMessage("About section updated successfully!");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          About Management
        </h1>

        <p className="mt-2 text-sm text-secondary">
          Manage the content and information of your About section.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* About Content */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <MdOutlineEdit size={24} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">
                About Content
              </h2>

              <p className="text-sm text-secondary">
                Update your About section information.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Section Title
              </label>

              <input
                type="text"
                name="title"
                value={aboutData.title}
                onChange={handleChange}
                placeholder="Enter section title"
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              />
            </div>

            {/* Subtitle */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Section Subtitle
              </label>

              <input
                type="text"
                name="subtitle"
                value={aboutData.subtitle}
                onChange={handleChange}
                placeholder="Enter subtitle"
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              />
            </div>
          </div>

          {/* Description */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium text-foreground">
              Description
            </label>

            <textarea
              name="description"
              rows={6}
              value={aboutData.description}
              onChange={handleChange}
              placeholder="Write about yourself..."
              className="w-full resize-y rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
            />
          </div>
        </div>

        {/* About Statistics */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <MdOutlineWork size={24} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">
                About Statistics
              </h2>

              <p className="text-sm text-secondary">
                Update your experience and project information.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {/* Experience */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Years of Experience
              </label>

              <input
                type="number"
                name="experience"
                min="0"
                value={aboutData.experience}
                onChange={handleChange}
                placeholder="Enter years"
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              />
            </div>

            {/* Completed Projects */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Completed Projects
              </label>

              <input
                type="number"
                name="completedProjects"
                min="0"
                value={aboutData.completedProjects}
                onChange={handleChange}
                placeholder="Enter completed projects"
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* About Image */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <MdOutlineImage size={24} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">
                About Image
              </h2>

              <p className="text-sm text-secondary">
                Upload your About section image.
              </p>
            </div>
          </div>

          <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/10 bg-background p-6 text-center transition hover:border-primary">
            <MdOutlineImage size={36} className="mb-3 text-primary" />

            <span className="text-sm font-medium text-foreground">
              {aboutImage
                ? aboutImage.name
                : "Click to upload an image"}
            </span>

            <span className="mt-2 text-xs text-secondary">
              PNG, JPG or WEBP
            </span>

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Success Message */}
        {message && (
          <div className="rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
            {message}
          </div>
        )}

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/80"
          >
            <MdOutlineSave size={20} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default AboutManagement;
