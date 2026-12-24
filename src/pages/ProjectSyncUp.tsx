import { getProjectBySlug } from '../data/projects';
import { ProjectDetailLayout } from '../components/ProjectDetailLayout';

export function ProjectSyncUp() {
  const project = getProjectBySlug('syncup')!;
  return <ProjectDetailLayout project={project} />;
}
