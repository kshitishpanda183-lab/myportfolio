import { useTranslation } from "react-i18next";
import { skills } from "../../data/skills";
import Section from "../ui/Section";

function Skills() {
  const { t } = useTranslation();

  return (
    <Section id="skills" title={t("sections.skills")}>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => (
          <article key={group.category} className="comic-panel">
            <h3 className="font-display text-2xl font-black uppercase text-action">
              {group.category}
            </h3>
            <ul className="mt-5 space-y-3 text-paper/80">
              {group.items.map((skill) => (
                <li key={skill} className="flex items-center justify-between gap-4">
                  <span>{skill}</span>
                  <span className="h-2 w-16 bg-white/10">
                    <span className="block h-full w-4/5 bg-action" />
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default Skills;
