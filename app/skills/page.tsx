import type { Metadata } from "next";
import SkillTerminal from "@/app/ui/skills/SkillTerminal";

export const metadata: Metadata = {
  title: "Skills · Tebogo Dube",
  description:
    "Frontend, state, integrations, AI, hosting, and the tools used to ship.",
};

const SkillsPage = () => {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden py-3">
      <SkillTerminal />
    </div>
  );
};

export default SkillsPage;
