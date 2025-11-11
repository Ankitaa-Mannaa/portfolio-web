import React from "react";
import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import ServicesSection from "./ServicesSection";
import WorksSection from "./WorksSection";
import ExperienceEducation from "./ExperienceEducation";
import SkillsSection from "./SkillsSection";
import BlogsSection from "./BlogsSection";
import ContactSection from "./ContactSection";

export default function PortfolioPreview({ data }) {
  if (!data)
    return <p className="text-center text-gray-500 mt-10">No data available</p>;

  return (
    <div className="space-y-16 p-10">
      <HeroSection data={data} />
      <StatsSection stats={data.stats} />
      <ServicesSection services={data.services} />
      <WorksSection works={data.works} />
      <ExperienceEducation
        experience={data.experience}
        education={data.education}
      />
      <SkillsSection skills={data.skills} />
      <BlogsSection blogs={data.blogs} />
      <ContactSection contact={data.contact} />
    </div>
  );
}
