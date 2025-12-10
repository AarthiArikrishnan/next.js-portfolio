"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [

{
  id: 1,
  title: "Food Ordering",
  description: "food ordering using HTML, CSS, JavaScript",
  image: "/images/projects/food.jpeg",
  tag: ["All", "Web"],
  gitUrl: "https://github.com/aarthiarikrishnan/foodorder",
  previewUrl: "https://aarthiarikrishnan.github.io/foodorder/",
},

{
  id: 2,
  title: "Money Tracker Application",
  description: "money tracker application helps users track daily income and expense",
  image: "/money.jpeg",    // Correct path
  tag: ["All", "Web"],
  gitUrl: "https://github.com/aarthiarikrishnan/Moneytracker",
  previewUrl: "https://aarthiarikrishnan.github.io/Money-Tracker/",
},

{
  id: 3,
  title: "Candy Crush",
  description: "candy crush game using HTML, CSS, JavaScript",
  image: "/images/projects/candy.jpeg",
  tag: ["All", "Web"],
  gitUrl: "https://github.com/aarthiarikrishnan/Candy_Crush_Game",
  previewUrl: "https://aarthiarikrishnan.github.io/Candy_Crush_Game/",
},


{
  id: 4,
  title: "Weather App",
  description: "weather app built with Django",
  image: "/images/projects/weather.jpeg",
  tag: ["All", "Web"],   // you can also add "Django" as category
  gitUrl: "https://github.com/AarthiArikrishnan/WeatherApp_Django",
  previewUrl: "/",
},

{
  id: 5,
  title: "Jewelcraft",
  description: "jewelcraft using HTML, CSS",
  image: "/images/projects/jewel.jpeg",
  tag: ["All", "Web"],
  gitUrl: "https://github.com/AarthiArikrishnan/JewelcraftProject",
  previewUrl: "/",
},


 
// {
//   id: 6,
//   title: "Portfolio using React.js",
//   description: "portfolio using react.js and tailwind css",
//   image: "/public/images/projects/portfolio.jpeg",
//   tag: ["All", "Web"],
//   gitUrl: "https://github.com/AarthiArikrishnan/My-portfolio",
//   previewUrl: "https://aarthiarikrishnan.github.io/My-portfolio/",
// }
{
  id: 6,
  title: "Portfolio using React.js",
  description: "portfolio using React.js and Tailwind CSS",
  image: "/images/projects/portfolio.jpeg",
  tag: ["All", "Web"],
  gitUrl: "https://github.com/AarthiArikrishnan/My-portfolio",
  previewUrl: "https://aarthiarikrishnan.github.io/My-portfolio/",
}


];

const ProjectsSection = () => {
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects">
      <h2 className="text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
        My Projects
      </h2>
      <div className="text-white flex flex-row justify-center items-center gap-2 py-6">
        <ProjectTag
          onClick={handleTagChange}
          name="All"
          isSelected={tag === "All"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Web"
          isSelected={tag === "Web"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Mobile"
          isSelected={tag === "Mobile"}
        />
      </div>
      <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;