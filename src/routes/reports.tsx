import { createFileRoute } from '@tanstack/react-router';
import { ReportsPage } from '@/components/workbench/pages';
import { pageMeta } from '@/lib/page-meta';
export const Route=createFileRoute('/reports')({head:()=>pageMeta('Reports','View and download finished demonstration reports from your agent team.'),component:ReportsPage});
