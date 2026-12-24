import React from "react";
import "./AboutPage.css";

import FeaturesOfCampus from "../../components/FeaturesOfCampus/FeaturesOfCampus";
import EducationSection from "../../components/EducationSection/EducationSection";
import CareerDevelopment from "../../components/CareerDevelopment/CareerDevelopment";

const AboutPage = () => {
  return (
    <main className="about_page">
      <EducationSection />

      <FeaturesOfCampus />
      <CareerDevelopment/>
    </main>
  );
};

export default AboutPage;