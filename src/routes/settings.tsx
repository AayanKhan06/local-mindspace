import { createFileRoute } from '@tanstack/react-router';
import { SettingsPage } from '@/components/workbench/pages';
import { pageMeta } from '@/lib/page-meta';
export const Route=createFileRoute('/settings')({head:()=>pageMeta('Workspace settings','Choose local or cloud model preferences and configure your workbench appearance.'),component:SettingsPage});
