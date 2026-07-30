import type { Seo } from "@/content/types";

export const servicesPage: {
  seo: Seo;
  hero: { title: string; description: string; image?: string };
  intro: { title: string; description: string };
  services: { slug: string; title: string; summary: string; body: string[] }[];
  categories?: {
    name: string;
    color: string;
    icon: string;
    items: { name: string; gallery: string[] }[];
  }[];
} = {
  seo: {
    title: "Scholarly Impact Consulting Co. | Comprehensive Consulting Services",
    description:
      "Explore our wide range of consulting services at Scholarly Impact Consulting Co., including Business and Management Consulting, Research Administration, Professional Development, Accounting and Auditing, and IT Services. Tailored solutions for your business needs.",
  },
  hero: {
    title: "Unlock your business potential with expert solutions.",
    description:
      "We provide cutting-edge consulting services designed to drive growth, enhance efficiency, and solve complex challenges.",
  },
  intro: {
    title: "What We Offer",
    description:
      "We use data-driven strategies and industry expertise to empower businesses of all sizes to achieve sustainable success.",
  },
  services: [],
  categories: [
    {
      name: "Business and Management Consulting",
      color: "#154734",
      icon: "tune",
      items: [
        { name: "Strategic Planning", gallery: [] },
        { name: "Organization Diagnosis", gallery: [] },
        { name: "Job Pricing", gallery: [] },
        { name: "Restructuring", gallery: [] },
        { name: "Policy Review and Revision", gallery: [] },
        { name: "Organizational Performance Evaluation", gallery: [] },
        { name: "Employee Performance Evaluation", gallery: [] },
        { name: "Manager Performance Evaluation", gallery: [] },
        { name: "Marketing Plan", gallery: [] },
        { name: "HR Succession Planning", gallery: [] },
      ],
    },
    {
      name: "Research Administration and Development",
      color: "#7c5c2f",
      icon: "lab_profile",
      items: [
        { name: "Thesis and Dissertation Writing Consultation", gallery: [] },
        { name: "Research and Statistical Analysis", gallery: [] },
        { name: "Qualitative Data Analysis", gallery: [] },
        { name: "Program Evaluation", gallery: [] },
        { name: "Research and Instrument Development", gallery: [] },
        { name: "Customer Satisfaction Survey", gallery: [] },
        { name: "Political Survey", gallery: [] },
        { name: "Feasibility Study", gallery: [] },
        { name: "Seminar-Workshops", gallery: [] },
      ],
    },
    {
      name: "Professional Development",
      color: "#375a7f",
      icon: "school",
      items: [
        { name: "Management Training", gallery: [] },
        { name: "Executive Leadership Training", gallery: [] },
        { name: "Data Analysis Training", gallery: [] },
        { name: "Executive Writing", gallery: [] },
        { name: "Public Speaking Seminar Workshop", gallery: [] },
      ],
    },
    {
      name: "Accounting and Auditing Services",
      color: "#5f3b63",
      icon: "account_balance",
      items: [
        { name: "Audited Financial Statements Preparation", gallery: [] },
        { name: "Inhouse Financial Statement Preparation", gallery: [] },
        { name: "Accounting and Bookkeeping Training", gallery: [] },
        { name: "Financial Statements Analysis", gallery: [] },
        { name: "Auditing Services", gallery: [] },
        { name: "Bookkeeping Services", gallery: [] },
      ],
    },
    {
      name: "IT Services",
      color: "#0f766e",
      icon: "computer",
      items: [
        { name: "Sales and Inventory System", gallery: [] },
        { name: "Accounting System", gallery: [] },
        { name: "POS (Point of Sale)", gallery: [] },
        { name: "Human Resource System", gallery: [] },
        { name: "Website Development", gallery: [] },
        { name: "Chatbot Development", gallery: [] },
      ],
    },
  ],
};
