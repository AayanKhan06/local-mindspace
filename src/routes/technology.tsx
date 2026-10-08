import { createFileRoute } from '@tanstack/react-router';
import { TechnologyPage } from '@/components/workbench/product';
import { pageMeta } from '@/lib/page-meta';
export const Route=createFileRoute('/technology')({head:()=>pageMeta('Technology','Explore the planned Ollama, LangGraph and Python document intelligence stack.'),component:TechnologyPage});
