import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from 'react';
import { toast } from 'sonner';
import { approvalGateBeforeStep, DEMO_STEPS, isSupportedDocument, makeDemoReport, type ApprovalGate } from '@/lib/workbench-demo';

export type DocumentItem = { id:string; name:string; type:string; size:string; uploaded:string; file?:File };
export type ReportItem = { id:string; title:string; created:string; sources:string[]; content:string };
export type RunItem = { id:string; goal:string; status:'Running'|'Completed'|'Stopped'; created:string; sources:string[] };
export type ApprovalRequest = { gate:ApprovalGate; resumeAt:number };

const samples:DocumentItem[] = [
 {id:'1',name:'Q3_Financial_Report.pdf',type:'PDF',size:'2.4 MB',uploaded:'Today'},
 {id:'2',name:'Research_Insights.docx',type:'DOCX',size:'1.8 MB',uploaded:'Today'},
 {id:'3',name:'Meeting_Notes.txt',type:'TXT',size:'24 KB',uploaded:'Yesterday'},
];

function useStoreValue() {
 const [documents,setDocuments]=useState<DocumentItem[]>(samples);
 const [reports,setReports]=useState<ReportItem[]>([{id:'sample',title:'Q3 financial executive summary',created:'Sample report',sources:['Q3_Financial_Report.pdf'],content:makeDemoReport('Create a financial executive summary',['Q3_Financial_Report.pdf'])}]);
 const [runs,setRuns]=useState<RunItem[]>([]);
 const [step,setStep]=useState(-1);
 const [running,setRunning]=useState(false);
 const [approvalRequired,setApprovalRequired]=useState<ApprovalRequest|null>(null);
 const [goal,setGoal]=useState('');
 const [model,setModel]=useState('Ollama — Local');
 const [light,setLight]=useState(false);
 const [activeReport,setActiveReport]=useState<ReportItem|null>(null);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const advanceRef=useRef<(index:number)=>void>(()=>{});
 const activeRunId=useRef<string|null>(null);
 const approvedGates=useRef(new Set<ApprovalGate>());

 useEffect(()=>{document.documentElement.classList.toggle('light',light);},[light]);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);

 function upload(files:FileList|File[]) {
  const accepted=Array.from(files).filter(f=>isSupportedDocument(f.name));
  if(accepted.length!==files.length)toast.error('Only PDF, DOCX and TXT files are supported.');
  if(!accepted.length)return;
  setDocuments(prev=>[...accepted.map(f=>({id:crypto.randomUUID(),name:f.name,type:f.name.split('.').pop()?.toUpperCase() ?? 'TXT',size:f.size>1048576?`${(f.size/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(f.size/1024))} KB`,uploaded:'Today',file:f})),...prev]);
  toast.success(`${accepted.length} document${accepted.length===1?'':'s'} added to this session.`);
 }

  function start(objectiveOverride?:string) {
  if(running)return;
   const objective=(objectiveOverride??goal).trim();
   if(!objective){toast.error('Enter a goal for your AI team.');return;}
   setGoal(objective);
  const id=crypto.randomUUID();
  activeRunId.current=id;
  approvedGates.current=new Set();
  const sources=documents.map(d=>d.name);
  const created=new Date().toLocaleString();
  setRunning(true);
  setStep(0);
  setApprovalRequired(null);
  setActiveReport(null);
  setRuns(prev=>[{id,goal:objective,status:'Running',created,sources},...prev]);

  function advance(index:number) {
   timer.current=setTimeout(()=>{
    const gate=approvalGateBeforeStep(index);
    if(gate&&!approvedGates.current.has(gate)){setStep(index-1);setApprovalRequired({gate,resumeAt:index});return;}
    setStep(index);
    if(index===DEMO_STEPS.length-1){
     setRunning(false);
     setApprovalRequired(null);
     activeRunId.current=null;
     const report={id,title:objective.length>65?objective.slice(0,62)+'…':objective,created,sources,content:makeDemoReport(objective,sources)};
     setReports(prev=>[report,...prev]);
     setActiveReport(report);
     setRuns(prev=>prev.map(r=>r.id===id?{...r,status:'Completed'}:r));
     toast.success('Your demonstration report is ready.');
    }else advance(index+1);
   },1500);
  }
  advanceRef.current=advance;
  advance(1);
 }

 function approveApproval() {
  const request=approvalRequired;
  if(!request)return;
  approvedGates.current.add(request.gate);
  setApprovalRequired(null);
  toast.success(request.gate==='python'?'Python step approved.':'Report generation approved.');
  advanceRef.current(request.resumeAt);
 }

 function stopApproval() {
  if(!approvalRequired)return;
  if(timer.current)clearTimeout(timer.current);
  setApprovalRequired(null);
  setStep(-1);
  setRunning(false);
  const stoppedRunId=activeRunId.current;
  activeRunId.current=null;
  if(stoppedRunId)setRuns(prev=>prev.map(r=>r.id===stoppedRunId?{...r,status:'Stopped'}:r));
  toast.success('Run stopped before continuing.');
 }

 function download(report:ReportItem) {
  const url=URL.createObjectURL(new Blob([report.content],{type:'text/markdown;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='ai-workbench-report.md';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  toast.success('Demonstration report downloaded.');
 }

 return {documents,reports,runs,step,running,approvalRequired,goal,setGoal,model,setModel,light,setLight,activeReport,upload,start,approveApproval,stopApproval,download,deleteDocument:(id:string)=>{setDocuments(p=>p.filter(d=>d.id!==id));toast.success('Document removed from this session.');}};
}

type Store=ReturnType<typeof useStoreValue>;
const Context=createContext<Store|null>(null);
export function WorkbenchProvider({children}:{children:ReactNode}){const value=useStoreValue();return <Context.Provider value={value}>{children}</Context.Provider>}
export function useWorkbench(){const context=useContext(Context);if(!context)throw new Error('WorkbenchProvider is required');return context;}