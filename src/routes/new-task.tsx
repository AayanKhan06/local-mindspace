import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/workbench/dashboard';
import { pageMeta } from '@/lib/page-meta';
export const Route=createFileRoute('/new-task')({head:()=>pageMeta('New task','Add documents and define a goal for the Planner, Worker and Writer demonstration team.'),component:()=> <Dashboard newTask/>});
