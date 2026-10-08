import { createFileRoute } from '@tanstack/react-router';
import { RoadmapPage } from '@/components/workbench/product';
import { pageMeta } from '@/lib/page-meta';
export const Route=createFileRoute('/roadmap')({head:()=>pageMeta('Product roadmap','See what is available now and what comes next for private agentic document intelligence.'),component:RoadmapPage});
