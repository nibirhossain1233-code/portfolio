
"use client";

import { useState } from "react";
import {
  MdPerson,
  MdDescription,
  MdCloudUpload,
  MdSave,
  MdLink,
  MdImage,
} from "react-icons/md";

const HeroManagement = () => {
  const [heroData, setHeroData] = useState({
    name: "Nibir Hossain",
    profession: "MERN Stack Developer",
    description:
      "I am a passionate web developer who loves creating modern and responsive websites.",
    profileImage: "",
    cv: "",
    email: "example@gmail.com",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    facebook: "https://facebook.com/",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setHeroData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;

    if (files && files[0]) {
      setHeroData((prev) => ({
        ...prev,
        [name]: files[0].name,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage(
      "Form ready! Backend integration is required to save these changes."
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Hero Management
        </h1>

        <p className="mt-2 text-sm text-secondary">
          Manage your portfolio hero section content.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <MdPerson size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Basic Information
              </h2>

              <p className="text-sm text-secondary">
                Update your personal information.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={heroData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-secondary focus:border-primary"
              />
            </div>

            {/* Profession */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Profession
              </label>

              <input
                type="text"
                name="profession"
                value={heroData.profession}
                onChange={handleChange}
                placeholder="Enter your profession"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-secondary focus:border-primary"
              />
            </div>
          </div>

          {/* Description */}
          <div className="mt-5">
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
              <MdDescription size={18} />
              Description
            </label>

            <textarea
              name="description"
              value={heroData.description}
              onChange={handleChange}
              rows={5}
              placeholder="Write your hero description..."
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-secondary focus:border-primary"
            />
          </div>
        </div>

        {/* Image & CV */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <MdImage size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Media Information
              </h2>

              <p className="text-sm text-secondary">
                Manage your profile image and CV.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Profile Image */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Profile Image
              </label>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/5 px-4 py-8 text-center transition hover:border-primary hover:bg-primary/5">
                <MdCloudUpload
                  size={32}
                  className="mb-2 text-primary"
                />

                <span className="text-sm font-medium text-foreground">
                  Upload Profile Image
                </span>

                <span className="mt-1 text-xs text-secondary">
                  PNG, JPG or WEBP
                </span>

                <input
                  type="file"
                  name="profileImage"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {heroData.profileImage && (
                <p className="mt-2 break-all text-xs text-primary">
                  Selected: {heroData.profileImage}
                </p>
              )}
            </div>

            {/* CV */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                CV / Resume
              </label>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/5 px-4 py-8 text-center transition hover:border-primary hover:bg-primary/5">
                <MdCloudUpload
                  size={32}
                  className="mb-2 text-primary"
                />

                <span className="text-sm font-medium text-foreground">
                  Upload Your CV
                </span>

                <span className="mt-1 text-xs text-secondary">
                  PDF format recommended
                </span>

                <input
                  type="file"
                  name="cv"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {heroData.cv && (
                <p className="mt-2 break-all text-xs text-primary">
                  Selected: {heroData.cv}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <MdLink size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Social Links
              </h2>

              <p className="text-sm text-secondary">
                Update your social media profiles.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              { name: "email", label: "Email Address" },
              { name: "github", label: "GitHub URL" },
              { name: "linkedin", label: "LinkedIn URL" },
              { name: "facebook", label: "Facebook URL" },
            ].map((item) => (
              <div key={item.name}>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  {item.label}
                </label>

                <input
                  type="text"
                  name={item.name}
                  value={heroData[item.name]}
                  onChange={handleChange}
                  placeholder={`Enter ${item.label}`}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-secondary focus:border-primary"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {message && (
            <p className="text-sm text-primary">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/80 sm:ml-auto"
          >
            <MdSave size={20} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default HeroManagement;
