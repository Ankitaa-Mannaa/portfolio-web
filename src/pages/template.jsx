// pages/Preview.jsx
import React from "react";
import PortfolioPreview from "../components/preview/PortfolioPreview";

export default function Template() {
  // Hardcoded mock data for testing
  const sampleData = {
    name: "",
    title: "Full Stack Developer",
    bio: "I build responsive, scalable web applications using React, Next.js, and Flask.",
    hero: {
    headline: "Web Developer + UX Designer",
    subheadline:
      "I break down complex user experience problems to create integrity-focused solutions that connect billions of people.",
    profileImageUrl:
      "https://avatars.githubusercontent.com/u/9919?s=280&v=4",
    cvLink: "#",
    },
    socials: {
        facebook: "#",
        linkedin: "#",
        dribbble: "#",
        github: "#",
    },
    stats: [
      { value: "5+", label: "Years Experience" },
      { value: "30+", label: "Projects" },
      { value: "10+", label: "Clients" },
    ],
    services: [
      {
        title: "Web Development",
        description:
          "Building modern, scalable, and maintainable web applications.",
      },
      {
        title: "UI/UX Design",
        description:
          "Designing intuitive and user-friendly interfaces with a focus on accessibility.",
      },
    ],
    works: {
  categories: ["All", "Apps", "Content", "UX/UI"],
  items: [
    {
      title: "Creative Agency A",
      imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
      projectLink: "https://github.com",
      category: "Apps",
      description: "Developed a full-stack branding platform focusing on responsive design and brand identity consistency."
    },
    {
      title: "App Redesign Concept",
      imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
      projectLink: "https://github.com",
      category: "UX/UI",
      description: "Developed a full-stack branding platform focusing on responsive design and brand identity consistency."
    },
  ],
},
    skills: [
      {
        name: "React",
        percent: 90,
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "JavaScript",
        percent: 85,
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "Python",
        percent: 80,
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "Tailwind CSS",
        percent: 88,
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
      },
    ],
    experience: [
      {
        title: "Senior Developer",
        org: "TechVision Labs",
        description: "Led a team of developers to build scalable web applications for clients in various industries.",
        range: "2022 – Present",
      },
      {
        title: "Frontend Engineer",
        org: "Creative Minds",
        description: "Led a team of developers to build scalable web applications for clients in various industries.",
        range: "2020 – 2022",
      },
    ],
    education: [
      {
        title: "B.Tech in Computer Science",
        org: "NIT Trichy",
        range: "2016 – 2020",
      },
    ],
    blogs: [
      {
        tag: "Development",
        title: "Optimizing React Apps for Performance",
        date: "Oct 10, 2025",
        imageUrl:
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
        blogLink: "https://yourblogdomain.com/react-performance",
      },
      {
        tag: "Design",
        title: "Minimalism in UI Design",
        date: "Aug 22, 2025",
        imageUrl:
          "https://images.unsplash.com/photo-1505685296765-3a2736de412f?w=800",
      blogLink: "https://yourblogdomain.com/react-performance",
      },
    ],
    contact: {
      phone: "+91 9876543210",
      email: "ankita@example.com",
      addressLine1: "A-45, Saket",
      addressLine2: "New Delhi, India",
      formIntro:
    "I design, solve problems and code beautifully simple things, and I love what I do.",
    },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-full">
        <PortfolioPreview data={sampleData} />
      </div>
    </div>
  );
}
