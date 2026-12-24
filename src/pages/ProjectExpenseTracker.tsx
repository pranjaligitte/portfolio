import { getProjectBySlug } from '../data/projects';
import { ProjectDetailLayout } from '../components/ProjectDetailLayout';

export function ProjectExpenseTracker() {
  const project = getProjectBySlug('smart-expense-tracker')!;
  return <ProjectDetailLayout project={project} />;
}
