import { createFileRoute } from '@tanstack/react-router';
import { SecurityPage } from '@/components/workbench/product';
import { pageMeta } from '@/lib/page-meta';
export const Route=createFileRoute('/security')({head:()=>pageMeta('Privacy by Design','Explore the planned local processing, sandbox safety and privacy boundaries of AI Workbench.'),component:SecurityPage});
