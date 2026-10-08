import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/workbench/product';
import { pageMeta } from '@/lib/page-meta';
export const Route=createFileRoute('/product')({head:()=>pageMeta('Agentic AI Workbench','Your Private AI Team. Your Data Stays Yours. Private document intelligence with Planner, Worker and Writer agents.'),component:ProductPage});
