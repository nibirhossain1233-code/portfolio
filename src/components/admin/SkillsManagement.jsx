
"use client";

import { useState } from "react";
import {
  MdOutlinePsychology,
  MdOutlineAdd,
  MdOutlineEdit,
  MdOutlineDelete,
  MdOutlineClose,
  MdOutlineSave,
  MdOutlineCode,
  MdOutlineDesignServices,
} from "react-icons/md";

const initialSkills = [
  {
    id: 1,
    name: "HTML",
    category: "Frontend",
    percentage: 90,
  },
  {
    id: 2,
    name: "CSS",
    category: "Frontend",
    percentage: 85,
  },
  {
    id: 3,
    name: "JavaScript",
    category: "Frontend",
    percentage: 75,
  },
  {
    id: 4,
    name: "React.js",
    category: "Frontend",
    percentage: 70,
  },
  {
    id: 5,
    name: "Next.js",
    category: "Frontend",
    percentage: 65,
  },
  {
    id: 6,
    name: "Node.js",
    category: "Backend",
    percentage: 60,
  },
  {
    id: 7,
    name: "MongoDB",
    category: "Backend",
    percentage: 55,
  },
  {
    id: 8,
    name: "Tailwind CSS",
    category: "Frontend",
    percentage: 85,
  },
];

const SkillsManagement = () => {
  const [skills, setSkills] = useState(initialSkills);

  const [formData, setFormData] = useState({
    name: "",
    category: "Frontend",
    percentage: 50,
  });

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");

  const categories = ["All", "Frontend", "Backend", "Tools"];

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: name === "percentage" ? Number(value) : value,
    }));
  };

  // Open Add Form
  const handleAdd = () => {
    setFormData({
      name: "",
      category: "Frontend",
      percentage: 50,
    });

    setEditingId(null);
    setShowForm(true);
  };

  // Open Edit Form
  const handleEdit = (skill) => {
    setFormData({
      name: skill.name,
      category: skill.category,
      percentage: skill.percentage,
    });

    setEditingId(skill.id);
    setShowForm(true);
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) return;

    if (editingId) {
      setSkills((prevSkills) =>
        prevSkills.map((skill) =>
          skill.id === editingId
            ? { ...skill, ...formData }
            : skill
        )
      );

      setMessage("Skill updated successfully!");
    } else {
      setSkills((prevSkills) => [
        ...prevSkills,
        {
          id: Date.now(),
          ...formData,
        },
      ]);

      setMessage("New skill added successfully!");
    }

    setShowForm(false);
    setEditingId(null);

    setFormData({
      name: "",
      category: "Frontend",
      percentage: 50,
    });

    setTimeout(() => setMessage(""), 3000);
  };

  // Delete Skill
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this skill?"
    );

    if (!confirmDelete) return;

    setSkills((prevSkills) =>
      prevSkills.filter((skill) => skill.id !== id)
    );

    setMessage("Skill deleted successfully!");

    setTimeout(() => setMessage(""), 3000);
  };

  // Filter Skills
  const filteredSkills =
    filter === "All"
      ? skills
      : skills.filter((skill) => skill.category === filter);

  // Category Icon
  const getCategoryIcon = (category) => {
    if (category === "Backend") {
      return <MdOutlineCode size={20} />;
    }

    if (category === "Tools") {
      return <MdOutlineDesignServices size={20} />;
    }

    return <MdOutlinePsychology size={20} />;
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Skills Management
          </h1>

          <p className="mt-2 text-sm text-secondary">
            Manage the skills and proficiency levels displayed on your portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/80"
        >
          <MdOutlineAdd size={21} />
          Add New Skill
        </button>
      </div>

      {/* Success Message */}
      {message && (
        <div className="rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
          {message}
        </div>
      )}

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-secondary">Total Skills</p>

          <h2 className="mt-2 text-3xl font-bold text-foreground">
            {skills.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-secondary">Skill Categories</p>

          <h2 className="mt-2 text-3xl font-bold text-foreground">
            {new Set(skills.map((skill) => skill.category)).size}
          </h2>
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                {editingId ? "Edit Skill" : "Add New Skill"}
              </h2>

              <p className="mt-1 text-sm text-secondary">
                Enter your skill information.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg p-2 text-secondary transition hover:bg-white/10 hover:text-foreground"
              aria-label="Close form"
            >
              <MdOutlineClose size={22} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Skill Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Skill Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. JavaScript"
                required
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Tools">Tools</option>
              </select>
            </div>

            {/* Proficiency Level */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">
                  Proficiency Level
                </label>

                <span className="text-sm font-semibold text-primary">
                  {formData.percentage}%
                </span>
              </div>

              <input
                type="range"
                name="percentage"
                min="0"
                max="100"
                step="5"
                value={formData.percentage}
                onChange={handleChange}
                className="w-full cursor-pointer accent-primary"
              />

              <div className="mt-2 flex justify-between text-xs text-secondary">
                <span>Beginner</span>
                <span>Intermediate</span>
                <span>Advanced</span>
              </div>
            </div>

            {/* Form Buttons */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-secondary transition hover:bg-white/5 hover:text-foreground"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/80"
              >
                <MdOutlineSave size={19} />
                {editingId ? "Update Skill" : "Save Skill"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              filter === category
                ? "bg-primary text-white"
                : "border border-white/10 bg-white/5 text-secondary hover:text-foreground"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Skills List */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          All Skills
        </h2>

        {filteredSkills.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-12 text-center">
            <MdOutlinePsychology
              size={40}
              className="mx-auto mb-3 text-secondary"
            />

            <p className="text-sm text-secondary">
              No skills found in this category.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-primary/40"
              >
                {/* Skill Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-primary/10 p-3 text-primary">
                      {getCategoryIcon(skill.category)}
                    </div>

                    <div>
                      <h3 className="font-semibold text-foreground">
                        {skill.name}
                      </h3>

                      <p className="mt-1 text-xs text-secondary">
                        {skill.category}
                      </p>
                    </div>
                  </div>

                  <span className="text-lg font-bold text-primary">
                    {skill.percentage}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{
                      width: `${skill.percentage}%`,
                    }}
                  />
                </div>

                {/* Actions */}
                <div className="mt-5 flex gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => handleEdit(skill)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
                  >
                    <MdOutlineEdit size={18} />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(skill.id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-500/20 px-3 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                  >
                    <MdOutlineDelete size={18} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillsManagement;
