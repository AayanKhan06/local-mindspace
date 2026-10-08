import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from 'react';
import { toast } from 'sonner';
import { DEMO_STEPS, isSupportedDocument, makeDemoReport } from '@/lib/workbench-demo';
export type DocumentItem = { id:string; name:string; type:string; size:string; uploaded:string; file?:File };
export type ReportItem = { id:string; title:string; created:string; sources:string[]; content:string };
export type RunItem = { id:string; goal:string; status:'Running'|'Completed'; created:string; sources:string[] };
const samples:DocumentItem[] = [
 {id:'1',name:'Q3_Financial_Report.pdf',type:'PDF',size:'2.4 MB',uploaded:'Today'},
 {id:'2',name:'Research_Insights.docx',type:'DOCX',size:'1.8 MB',uploaded:'Today'},
 {id:'3',name:'Meeting_Notes.txt',type:'TXT',size:'24 KB',uploaded:'Yesterday'},
];
function useStoreValue() {
 const [documents,setDocuments]=useState<DocumentItem[]>(samples);
 const [reports,setReports]=useState<ReportItem[]>([{id:'sample',title:'Q3 financial executive summary',created:'Sample report',sources:['Q3_Financial_Report.pdf'],content:makeDemoReport('Create a financial executive summary',['Q3_Financial_Report.pdf'])}]);
 const [runs,setRuns]=useState<RunItem[]>([]); const [step,setStep]=useState(-1); const [running,setRunning]=useState(false); const [goal,setGoal]=useState('');
 const [model,setModel]=useState('Ollama — Local'); const [light,setLight]=useState(false); const [activeReport,setActiveReport]=useState<ReportItem|null>(null);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>{document.documentElement.classList.toggle('light',light);},[light]);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 function upload(files:FileList|File[]) { const accepted=Array.from(files).filter(f=>isSupportedDocument(f.name)); if(accepted.length!==files.length)toast.error('Only PDF, DOCX and TXT files are supported.'); if(!accepted.length)return;
 setDocuments(prev=>[...accepted.map(f=>({id:crypto.randomUUID(),name:f.name,type:f.name.split('.').pop()?.toUpperCase() ?? 'TXT',size:f.size>1048576?`${(f.size/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(f.size/1024))} KB`,uploaded:'Today',file:f})),...prev]);toast.success(`${accepted.length} document${accepted.length===1?'':'s'} added to this session.`); }
 function start() { if(running)return; if(!goal.trim()){toast.error('Enter a goal for your AI team.');return;} const id=crypto.randomUUID(); const sources=documents.map(d=>d.name); const objective=goal; const created=new Date().toLocaleString(); setRunning(true);setStep(0);setActiveReport(null);setRuns(prev=>[{id,goal:objective,status:'Running',created,sources},...prev]);
 function advance(index:number){timer.current=setTimeout(()=>{setStep(index);if(index===DEMO_STEPS.length-1){setRunning(false);const report={id,title:objective.length>65?objective.slice(0,62)+'…':objective,created,sources,content:makeDemoReport(objective,sources)};setReports(prev=>[report,...prev]);setActiveReport(report);setRuns(prev=>prev.map(r=>r.id===id?{...r,status:'Completed'}:r));toast.success('Your demonstration report is ready.');}else advance(index+1);},1500)} advance(1);
 }
 function download(report:ReportItem) { const url=URL.createObjectURL(new Blob([report.content],{type:'text/markdown;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='ai-workbench-report.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast.success('Demonstration report downloaded.'); }
 return {documents,reports,runs,step,running,goal,setGoal,model,setModel,light,setLight,activeReport,upload,start,download,deleteDocument:(id:string)=>{setDocuments(p=>p.filter(d=>d.id!==id));toast.success('Document removed from this session.');}};
}
type Store=ReturnType<typeof useStoreValue>;
const Context=createContext<Store|null>(null);
export function WorkbenchProvider({children}:{children:ReactNode}){const value=useStoreValue();return <Context.Provider value={value}>{children}</Context.Provider>}
export function useWorkbench(){const context=useContext(Context);if(!context)throw new Error('WorkbenchProvider is required');return context;}
