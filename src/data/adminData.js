import {
  MdDashboard,
  MdPerson,
  MdInfo,
  MdDesignServices,
  MdCode,
  MdWork,
  MdMail,
  MdOutlineWeb,
  MdSettings,
} from "react-icons/md";

export const adminMenu = [
  {
    id: "overview",
    name: "Overview",
    icon: MdDashboard,
  },
  {
    id: "hero",
    name: "Hero Section",
    icon: MdPerson,
  },
  {
    id: "about",
    name: "About Me",
    icon: MdInfo,
  },
  {
    id: "services",
    name: "Services",
    icon: MdDesignServices,
  },
  {
    id: "skills",
    name: "Skills",
    icon: MdCode,
  },
  {
    id: "portfolio",
    name: "Portfolio",
    icon: MdWork,
  },
  {
    id: "messages",
    name: "Messages",
    icon: MdMail,
  },
  {
    id: "footer",
    name: "Footer",
    icon: MdOutlineWeb,
  },
  {
    id: "settings",
    name: "Settings",
    icon: MdSettings,
  },
];

export const dashboardStats = [
  {
    id: 1,
    title: "Total Projects",
    value: "12",
    icon: MdWork,
    change: "+2 this month",
  },
  {
    id: 2,
    title: "Total Services",
    value: "06",
    icon: MdDesignServices,
    change: "Active services",
  },
  {
    id: 3,
    title: "Total Skills",
    value: "18",
    icon: MdCode,
    change: "Listed skills",
  },
  {
    id: 4,
    title: "Total Messages",
    value: "08",
    icon: MdMail,
    change: "3 unread messages",
  },
];

export const recentProjects = [
  {
    id: 1,
    name: "Portfolio Website",
    category: "Web Development",
    status: "Published",
  },
  {
    id: 2,
    name: "Job Board Application",
    category: "Full Stack",
    status: "Published",
  },
  {
    id: 3,
    name: "E-commerce Website",
    category: "Web Development",
    status: "Draft",
  },
];

export const recentMessages = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    message: "I want to discuss a project.",
    date: "Today",
    status: "Unread",
  },
  {
    id: 2,
    name: "Alex Smith",
    email: "alex@example.com",
    message: "Your portfolio looks great!",
    date: "Yesterday",
    status: "Read",
  },
];