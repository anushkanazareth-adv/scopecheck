export type Category = 'Consumer Mobile' | 'B2B SaaS' | 'D2C E-Commerce' | 'Fintech'
export type Constraint = 'Ship in 1 Week (MVP)' | 'High User Drop-off Risk' | 'Low Trust / First-Time Users' | 'Complex Edge Cases'
export type Brief = { idea: string; audience: string; category: Category; constraint: Constraint }
export type EdgeCase = { id: string; title: string; detail: string; severity: 'Critical' | 'UX Friction' | 'Nice-to-Have'; checked: boolean }
export const categories: Category[] = ['Consumer Mobile', 'B2B SaaS', 'D2C E-Commerce', 'Fintech']
export const constraints: Constraint[] = ['Ship in 1 Week (MVP)', 'High User Drop-off Risk', 'Low Trust / First-Time Users', 'Complex Edge Cases']
export const presets: { name: string; brief: Brief }[] = [
  { name: 'D2C Skincare Referral Loop', brief: { idea: 'A referral loop that rewards customers for sharing their skincare favorites', audience: 'Skincare shoppers and their friends', category: 'D2C E-Commerce', constraint: 'Low Trust / First-Time Users' } },
  { name: 'B2B SaaS Onboarding Checklist', brief: { idea: 'An onboarding checklist that helps new teams reach their first project milestone', audience: 'New workspace admins and their teams', category: 'B2B SaaS', constraint: 'High User Drop-off Risk' } },
  { name: 'UPI Split-Bill Reminder', brief: { idea: 'One-tap group bill split for late-night cab rides', audience: 'College students & young commuters', category: 'Fintech', constraint: 'Complex Edge Cases' } },
]
export const initialBrief = presets[2].brief

const categoryDetails: Record<Category, { action: string; check: string; confirm: string; cases: [string, string][]; metric: string; guardrail: string }> = {
  'Consumer Mobile': { action: 'Choose an option and continue', check: 'Check connectivity and save the action', confirm: 'Show a clear success state', cases: [['The user loses connectivity', 'Keep their progress and offer a retry without duplicating the action.'], ['Notifications are disabled', 'Provide an in-app route back to the task.']], metric: 'Completed actions per eligible user', guardrail: 'Dismissal and unwanted notification rate' },
  'B2B SaaS': { action: 'Choose a task and take the next step', check: 'Check workspace access and save progress', confirm: 'Show progress and the next useful action', cases: [['The user lacks workspace permissions', 'Explain the restriction and offer a path to request access.'], ['A teammate already completed the task', 'Refresh shared progress without losing context.']], metric: 'Teams reaching their first meaningful milestone', guardrail: 'Checklist abandonment and repeat prompts' },
  'D2C E-Commerce': { action: 'Choose a product or offer to share', check: 'Check eligibility and apply the offer', confirm: 'Explain the reward and what happens next', cases: [['The offer has expired or is ineligible', 'Explain the conditions before the customer commits.'], ['A referral link is shared more than once', 'Prevent duplicate rewards and keep the outcome transparent.']], metric: 'Eligible referrals that lead to a first purchase', guardrail: 'Unsubscribe and unwanted sharing rate' },
  'Fintech': { action: 'Enter the amount and choose participants', check: 'Verify amounts and payment details', confirm: 'Show who owes what and the next step', cases: [['A payment fails or is interrupted', 'Preserve the split and make it safe to retry.'], ['Someone pays twice or an amount changes', 'Prevent duplicate requests and show the latest balance.']], metric: 'Successful bill splits per initiated split', guardrail: 'Duplicate payment and payment dispute rate' },
}
export function getFlow(brief: Brief, state: string) {
 const d = categoryDetails[brief.category]
 if (state === 'Empty / First-Time State') return [
  { title: 'Discover the feature', text: `Introduce the value of “${brief.idea}” in context.`, note: 'Set expectations upfront' },
  { title: 'Start with guidance', text: `Help ${brief.audience} take a first step with a simple prompt.`, note: 'Offer an example or hint' },
  { title: 'Check what’s needed', text: 'Explain any permissions or information required before continuing.', note: 'Ask only for essentials' },
  { title: 'Make progress visible', text: 'Celebrate the first action and point to a useful next step.', note: 'Show a friendly success state' },
 ]
 if (state === 'Error / Offline State') return [
  { title: 'Return to the task', text: `Let ${brief.audience} find their way back to the feature.`, note: 'Keep context visible' },
  { title: 'Attempt the action', text: 'Keep entered details intact when the action cannot complete.', note: 'Preserve user input' },
  { title: 'Explain the issue', text: 'Use plain language to describe what went wrong and why.', note: 'Provide a safe retry' },
  { title: 'Recover with confidence', text: 'Confirm the final outcome or offer a clear alternative.', note: 'Never imply false success' },
 ]
 return [
  { title: 'User discovers feature', text: `Surface “${brief.idea}” at the moment it is relevant.`, note: 'Make the value clear' },
  { title: d.action, text: `Give ${brief.audience} a focused, low-effort way to begin.`, note: 'Keep the action simple' },
  { title: d.check, text: 'Validate the important details before moving forward.', note: 'Provide immediate feedback' },
  { title: d.confirm, text: 'Make the outcome clear and show what happens next.', note: 'Close the feedback loop' },
 ]
}
export function getCases(brief: Brief): EdgeCase[] {
 const d = categoryDetails[brief.category]
 const constraintCase: Record<Constraint, [string, string]> = {
  'Ship in 1 Week (MVP)': ['A requested feature is out of scope', 'Set expectations and provide a clear manual workaround.'],
  'High User Drop-off Risk': ['The user leaves partway through', 'Preserve progress and make returning to the task easy.'],
  'Low Trust / First-Time Users': ['A first-time user hesitates', 'Explain what will happen and make the action reversible where possible.'],
  'Complex Edge Cases': ['Conflicting or incomplete information', 'Validate inputs and explain how to resolve the conflict.'],
 }
 const entries: [string, string, EdgeCase['severity']][] = [[...d.cases[0], 'Critical'], [...d.cases[1], 'Critical'], [...constraintCase[brief.constraint], 'UX Friction'], ['The user has no existing data', `Give ${brief.audience} a useful first-time state instead of a dead end.`, 'UX Friction'], ['The user changes their mind', 'Provide a clear back or cancel action without losing context.', 'UX Friction'], ['The user needs extra guidance', 'Offer contextual help without interrupting the main flow.', 'Nice-to-Have']]
 return entries.map(([title, detail, severity], i) => ({ id: `case-${i}`, title, detail, severity, checked: false }))
}
export function getMetrics(brief: Brief) {
 const d = categoryDetails[brief.category]
 const research: Record<Constraint, string> = {
  'Ship in 1 Week (MVP)': 'Run five quick usability tests on a lightweight prototype before building.',
  'High User Drop-off Risk': 'Observe five users completing the flow and note where they hesitate or leave.',
  'Low Trust / First-Time Users': 'Interview first-time users and test whether they understand the commitment and outcome.',
  'Complex Edge Cases': 'Run scenario-based usability tests with interrupted, invalid, and recovery paths.',
 }
 return { metric: d.metric, guardrail: d.guardrail, research: research[brief.constraint] }
}
