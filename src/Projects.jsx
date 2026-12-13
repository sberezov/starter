import React from "react";
import { useFetchProjects } from "./fetchProjects";

function Projects() {
  const { loading, projects } = useFetchProjects();

  if (loading) {
    return <section className="projects">Loading...</section>;
  }

  return (
    <section className="projects">
      <div className="title">
        <h2>projects</h2>
        <div className="title-underline"></div>
      </div>
      <div className="projects-center">
        {projects.map((p) => {
          const { id, title, img, url } = p;
          return (
            <a key={id} target="_blank" href={url} rel="no" className="project">
              <img src={img} alt={title} className="img" />

              <h5>{title}</h5>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;
