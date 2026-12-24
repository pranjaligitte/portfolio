import { getProjectBySlug } from '../data/projects';
import { ProjectDetailLayout } from '../components/ProjectDetailLayout';

export function ProjectAutonomousQA() {
  const project = getProjectBySlug('autonomous-ai-qa')!;
  return <ProjectDetailLayout project={project} />;
}
