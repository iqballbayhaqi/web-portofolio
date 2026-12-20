import type { Project } from "@/lib/data";
import { tint } from "@/lib/data";
import { ChartIcon, PhoneIcon, PuzzleIcon } from "./Icons";

const PROJECT_ICONS: Record<string, (p: { className?: string }) => React.ReactElement> = {
  chart: ChartIcon,
  phone: PhoneIcon,
  puzzle: PuzzleIcon,
};

export default function ProjectLogo({ project }: { project: Project }) {
  const t = tint(project.color);
  if (project.logoType === "text") {
    return <div className={`text-5xl font-display font-bold text-${t} mb-2`}>{project.logo}</div>;
  }
  if (project.logoType === "devicon") {
    return (
      <div className={`w-16 h-16 mx-auto mb-3 bg-${project.color}/20 rounded-2xl flex items-center justify-center`}>
        <i className={`devicon-${project.logo}-plain text-3xl text-${t}`} />
      </div>
    );
  }
  const Icon = PROJECT_ICONS[project.logo] ?? ChartIcon;
  return (
    <div className={`w-16 h-16 mx-auto mb-3 bg-${project.color}/20 rounded-2xl flex items-center justify-center`}>
      <Icon className={`w-8 h-8 text-${t}`} />
    </div>
  );
}

