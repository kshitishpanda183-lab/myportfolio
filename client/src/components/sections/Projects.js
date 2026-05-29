import { useTranslation } from "react-i18next";
import { projects } from "../../data/projects";
import Section from "../ui/Section";
import ProjectCard from "../ui/ProjectCard";

function Projects() {
  const { t } = useTranslation();

  return (
    <Section id="projects" title={t("sections.works")}>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}

export default Projects;
