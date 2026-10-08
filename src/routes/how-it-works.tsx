import { createFileRoute } from '@tanstack/react-router';
import { HowPage } from '@/components/workbench/product';
import { pageMeta } from '@/lib/page-meta';
export const Route=createFileRoute('/how-it-works')({head:()=>pageMeta('How it works','Five steps from uploading documents to a finished report with your private AI team.'),component:HowPage});
