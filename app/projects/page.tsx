import type { Metadata } from "next";
import PagePrompt from "@/app/ui/generic/pagePrompt";
import WorkCard from "@/app/ui/projects/WorkCard";
import { experience, projects } from "@/lib/work";

export const metadata: Metadata = {
  title: "Projects · Tebogo Dube",
  description: "Experience and projects shipped by Tebogo Dube.",
};

const sectionLabelClass =
  "p-0 text-[15px] font-normal leading-none text-aqua md:text-[17px]";

const Projects = () => {
  return (
    <div className="py-3 pb-8">
      <PagePrompt
        path="C:/tebogo/projects"
        command="ls"
        line="Work I've shipped."
      />

      <section className="mt-8">
        <h2 className={sectionLabelClass}>./experience</h2>
        <div className="mt-5">
          {experience.map((item, index) => (
            <WorkCard key={item.id} item={item} divided={index > 0} />
          ))}
        </div>
      </section>

      <section className="mt-12 border-t border-white/10 pt-8">
        <h2 className={sectionLabelClass}>./projects</h2>
        <div className="mt-5">
          {projects.map((item, index) => (
            <WorkCard key={item.id} item={item} divided={index > 0} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
