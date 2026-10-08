import { createFileRoute } from '@tanstack/react-router';
import { DocumentsPage } from '@/components/workbench/pages';
import { pageMeta } from '@/lib/page-meta';
export const Route=createFileRoute('/documents')({head:()=>pageMeta('Documents','Manage and preview PDF, Word and text documents in your private workspace.'),component:DocumentsPage});
