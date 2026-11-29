
"use client";

import { useState } from "react";
import {
  MdOutlineDesignServices,
  MdOutlineAdd,
  MdOutlineEdit,
  MdOutlineDelete,
  MdOutlineClose,
  MdOutlineSave,
  MdOutlineCode,
  MdOutlineWeb,
  MdOutlinePhoneIphone,
} from "react-icons/md";

const initialServices = [
  {
    id: 1,
    title: "Web Development",
    description:
      "Building modern, responsive and user-friendly websites using the latest web technologies.",
    icon: "code",
  },
  {
    id: 2,
    title: "Web Design",
    description:
      "Creating clean, attractive and user-friendly website designs with a focus on user experience.",
    icon: "design",
  },
  {
    id: 3,
    title: "Responsive Design",
    description:
      "Making websites look great and work smoothly on desktop, tablet and mobile devices.",
    icon: "mobile",
  },
];

const iconOptions = [
  { value: "code", label: "Web Development" },
  { value: "design", label: "Web Design" },
  { value: "mobile", label: "Responsive Design" },
];

const ServicesManagement = () => {
  const [services, setServices] = useState(initialServices);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    icon: "code",
  });

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Open Add Form
  const handleAdd = () => {
    setFormData({
      title: "",
      description: "",
      icon: "code",
    });

    setEditingId(null);
    setShowForm(true);
  };

  // Open Edit Form
  const handleEdit = (service) => {
    setFormData({
      title: service.title,
      description: service.description,
      icon: service.icon,
    });

    setEditingId(service.id);
    setShowForm(true);
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      return;
    }

    if (editingId) {
      setServices((prevServices) =>
        prevServices.map((service) =>
          service.id === editingId
            ? { ...service, ...formData }
            : service
        )
      );

      setMessage("Service updated successfully!");
    } else {
      const newService = {
        id: Date.now(),
        ...formData,
      };

      setServices((prevServices) => [
        ...prevServices,
        newService,
      ]);

      setMessage("New service added successfully!");
    }

    setShowForm(false);
    setEditingId(null);

    setFormData({
      title: "",
      description: "",
      icon: "code",
    });

    setTimeout(() => setMessage(""), 3000);
  };

  // Delete Service
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    setServices((prevServices) =>
      prevServices.filter((service) => service.id !== id)
    );

    setMessage("Service deleted successfully!");

    setTimeout(() => setMessage(""), 3000);
  };

  // Render Service Icon
  const renderIcon = (icon) => {
    const iconClass = "text-3xl text-primary";

    switch (icon) {
      case "design":
        return <MdOutlineDesignServices className={iconClass} />;

      case "mobile":
        return <MdOutlinePhoneIphone className={iconClass} />;

      default:
        return <MdOutlineCode className={iconClass} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Services Management
          </h1>

          <p className="mt-2 text-sm text-secondary">
            Manage the services displayed on your portfolio website.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/80"
        >
          <MdOutlineAdd size={21} />
          Add New Service
        </button>
      </div>

      {/* Success Message */}
      {message && (
        <div className="rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
          {message}
        </div>
      )}

      {/* Service Count */}
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5">
        <div>
          <p className="text-sm text-secondary">
            Total Services
          </p>

          <h2 className="mt-1 text-2xl font-bold text-foreground">
            {services.length}
          </h2>
        </div>

        <div className="rounded-xl bg-primary/10 p-3 text-primary">
          <MdOutlineWeb size={28} />
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                {editingId ? "Edit Service" : "Add New Service"}
              </h2>

              <p className="mt-1 text-sm text-secondary">
                Enter the service information below.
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
            {/* Service Title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Service Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter service title"
                required
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              />
            </div>

            {/* Service Description */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Service Description
              </label>

              <textarea
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                placeholder="Write service description..."
                required
                className="w-full resize-y rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              />
            </div>

            {/* Service Icon */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Service Icon
              </label>

              <select
                name="icon"
                value={formData.icon}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              >
                {iconOptions.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                    className="bg-background"
                  >
                    {option.label}
                  </option>
                ))}
              </select>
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
                {editingId ? "Update Service" : "Save Service"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Services List */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          All Services
        </h2>

        {services.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-12 text-center">
            <MdOutlineDesignServices
              size={40}
              className="mx-auto mb-3 text-secondary"
            />

            <p className="text-sm text-secondary">
              No services added yet.
            </p>

            <button
              type="button"
              onClick={handleAdd}
              className="mt-4 text-sm font-semibold text-primary hover:underline"
            >
              Add your first service
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-primary/40"
              >
                {/* Card Header */}
                <div className="mb-4 flex items-start justify-between">
                  <div className="rounded-xl bg-primary/10 p-3">
                    {renderIcon(service.icon)}
                  </div>

                  <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-400">
                    Active
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-secondary">
                    {service.description}
                  </p>
                </div>

                {/* Card Actions */}
                <div className="mt-5 flex gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => handleEdit(service)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
                  >
                    <MdOutlineEdit size={18} />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(service.id)}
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

export default ServicesManagement;
