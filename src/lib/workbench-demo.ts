export const SUPPORTED_EXTENSIONS = ['pdf', 'docx', 'txt'];
export const DEMO_STEPS = [
 { agent: 'Planner', message: 'Task received. Defining the objective.', tool: 'plan_task' },
 { agent: 'Planner', message: 'Execution plan created with 5 ordered steps.', tool: 'plan_task' },
 { agent: 'Worker', message: 'Simulating document indexing and section retrieval.', tool: 'read_document' },
 { agent: 'Worker', message: 'Simulating Python analysis and chart generation.', tool: 'run_python' },
 { agent: 'Writer', message: 'Compiling a demonstration executive report.', tool: 'save_file' },
 { agent: 'Writer', message: 'Report ready. Demo workflow completed.', tool: 'save_file' },
] as const;
export type ApprovalGate = 'python' | 'report';
export function approvalGateBeforeStep(stepIndex: number): ApprovalGate | null {
  if (DEMO_STEPS[stepIndex]?.tool === 'run_python') return 'python';
  if (stepIndex === DEMO_STEPS.length - 1) return 'report';
  return null;
}
export function isSupportedDocument(name: string) { return SUPPORTED_EXTENSIONS.includes(name.split('.').pop()?.toLowerCase() ?? ''); }
export function makeDemoReport(goal: string, sources: string[]) {
 return `# Executive Report\n\nFRONTEND DEMONSTRATION — NOT AI-GENERATED ANALYSIS\n\n## Objective\n${goal}\n\n## Source documents\n${sources.join('\n') || 'No source documents; sample demonstration'}\n\n## Executive summary\nThis report demonstrates the Planner → Worker → Writer workflow. Uploaded documents were not parsed or analyzed. No model was called and no Python code was executed.\n\n## Demonstration workflow\n1. Define the objective and scope.\n2. Index and review source documents (simulated).\n3. Extract relevant information (simulated).\n4. Perform analysis and generate charts (simulated).\n5. Compile a downloadable report.\n\n## Recommendations\nConnect a locally hosted agent service and Ollama before using this platform for actual document analysis. Verify sandbox execution controls and privacy boundaries before processing sensitive data.\n\n## Limitations\nNo analytical findings are presented. Sample metrics elsewhere in the workspace are illustrative only. This session stores uploaded files in browser memory and does not send them to a model. Groq and Gemini integrations require explicit review because cloud processing sends data off-machine.\n`;
}
