import { createFileRoute } from '@tanstack/react-router';
import { RunsPage } from '@/components/workbench/pages';
import { pageMeta } from '@/lib/page-meta';
export const Route=createFileRoute('/agent-runs')({head:()=>pageMeta('Agent runs','Track multi-step Planner, Worker and Writer demonstration workflows.'),component:RunsPage});
