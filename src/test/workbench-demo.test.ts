import { describe, it, expect } from 'vitest';
import { approvalGateBeforeStep, isSupportedDocument, makeDemoReport, DEMO_STEPS } from '@/lib/workbench-demo';
describe('document format rules',()=>{
 it('accepts PDF',()=>expect(isSupportedDocument('report.PDF')).toBe(true));
 it('accepts Word DOCX',()=>expect(isSupportedDocument('report.docx')).toBe(true));
 it('accepts plain text',()=>expect(isSupportedDocument('report.txt')).toBe(true));
 it('rejects unsupported Excel documents',()=>expect(isSupportedDocument('report.xlsx')).toBe(false));
});
describe('demonstration workflow',()=>{
 it('runs Planner then Worker then Writer in six stages',()=>expect(DEMO_STEPS.map(s=>s.agent)).toEqual(['Planner','Planner','Worker','Worker','Writer','Writer']));
 it('requires human approval before the Python analysis stage',()=>expect(approvalGateBeforeStep(3)).toBe('python'));
 it('requires human approval before the final report stage',()=>expect(approvalGateBeforeStep(5)).toBe('report'));
 it('produces a report without claiming real processing',()=>expect(makeDemoReport('Summarize',['paper.pdf'])).toContain('Uploaded documents were not parsed or analyzed. No model was called and no Python code was executed.'));
});
