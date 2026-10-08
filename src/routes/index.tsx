import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/workbench/dashboard';
import { pageMeta } from '@/lib/page-meta';
export const Route = createFileRoute('/')({head:()=>pageMeta('Private AI Workspace','Plan, analyze and create downloadable demonstration reports with your private AI team.'),component:Dashboard});
