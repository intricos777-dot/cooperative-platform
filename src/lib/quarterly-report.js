// src/lib/quarterly-report.js — generates member-facing quarterly transparency report
export function generateReport({period,feeFlows,auditNotes}) {
  return `# Quarterly Transparency Report — ${period}\n\n## Coinbase Fee Flows\n${feeFlows.map(f=>`- ${f.label}: ${f.amount}`).join('\n')}\n\n## Audit Notes\n${auditNotes}\n\n## Governance\nMember vote outcomes and proposals listed in /transparency.\n`;
}
