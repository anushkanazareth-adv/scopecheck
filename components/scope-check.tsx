'use client'

import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Check, CheckCircle2, ChevronDown, CircleHelp, Clipboard, Compass, FileText, Flag, GitBranch, Lightbulb, ListChecks, MousePointer2, Plus, RefreshCw, ShieldCheck, Sparkles, Target, Zap } from 'lucide-react'
import { categories, constraints, getCases, getFlow, getMetrics, initialBrief, presets, type Brief, type EdgeCase } from '@/lib/scope'

const tabs = ['The steps', 'Things to watch for', 'How to measure'] as const
const states = ['Happy Path', 'Empty / First-Time State', 'Error / Offline State'] as const
const stateLabels: Record<(typeof states)[number], string> = { 'Happy Path': 'When it works', 'Empty / First-Time State': 'First time', 'Error / Offline State': 'Something goes wrong' }
const flowLabels = ['START', 'DO', 'CHECK', 'RESULT']
const flowIcons = [MousePointer2, Zap, ShieldCheck, CheckCircle2]

function Sidebar({ draft, setDraft, onGenerate }: { draft: Brief; setDraft: (brief: Brief) => void; onGenerate: () => void }) {
 return <aside className="sidebar">
   <div className="sidebar-content">
    <div className="section-kicker"><span className="kicker-icon"><Compass size={15} /></span> THE STARTING POINT</div>
    <h2>Shape your idea<span className="green-dot">.</span></h2>
    <p className="sidebar-intro">Tell us what you&apos;re building. We&apos;ll help you think through the details.</p>
    <div className="form-divider" />
    <form onSubmit={(e) => { e.preventDefault(); onGenerate() }} className="brief-form">
      <label className="field-label" htmlFor="idea">Feature idea <span>What are you building?</span></label>
      <textarea id="idea" required maxLength={180} value={draft.idea} onChange={(e) => setDraft({ ...draft, idea: e.target.value })} placeholder="Describe your feature idea..." rows={3} />
      <label className="field-label" htmlFor="audience">Target user <span>Who is it for?</span></label>
      <input id="audience" required maxLength={100} value={draft.audience} onChange={(e) => setDraft({ ...draft, audience: e.target.value })} placeholder="e.g. Young commuters" />
      <fieldset className="field-set"><legend className="field-label">Product category</legend><div className="pills">{categories.map((category) => <button type="button" key={category} className={`pill ${draft.category === category ? 'selected' : ''}`} aria-pressed={draft.category === category} onClick={() => setDraft({ ...draft, category })}>{category}</button>)}</div></fieldset>
      <label className="field-label" htmlFor="constraint">Primary constraint <span>What matters most right now?</span></label>
      <div className="select-wrap"><select id="constraint" value={draft.constraint} onChange={(e) => setDraft({ ...draft, constraint: e.target.value as Brief['constraint'] })}>{constraints.map((constraint) => <option key={constraint}>{constraint}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div>
      <button className="generate-button" type="submit"><Sparkles size={16} /> Make my plan <ArrowRight size={16} className="button-arrow" /></button>
      <p className="form-helper"><span className="status-dot" /> Works right here. No account or API key needed.</p>
    </form>
   </div>
   <div className="sidebar-footer"><span className="footer-mark">✳</span><div>Made for the messy middle.<br /><strong>Designed &amp; Built by Anushka Nazareth</strong></div></div>
 </aside>
}

function FlowView({ brief }: { brief: Brief }) {
 const [state, setState] = useState<(typeof states)[number]>(states[0])
 const flow = getFlow(brief, state)
 return <div className="tab-content">
   <div className="view-heading"><div><div className="eyebrow">FROM START TO FINISH</div><h2>Walk through the steps.</h2><p>See what happens when things go well, when someone is new, or when something breaks.</p></div><div className="small-stamp"><GitBranch size={15} /> 4 STEPS</div></div>
   <div className="state-panel"><div><div className="state-title"><span className="state-icon"><RefreshCw size={15} /></span> Try a different situation</div><p>Choose what happens to see the steps change.</p></div><div className="state-switcher" aria-label="Choose a situation">{states.map((item) => <button key={item} onClick={() => setState(item)} aria-pressed={state === item} className={state === item ? 'active' : ''}>{stateLabels[item]}</button>)}</div></div>
   <div className="flow-heading"><div><span className="live-dot" /> {stateLabels[state].toUpperCase()}</div><span>THE STEPS <ArrowDown size={13} /></span></div>
   <div className="flow-grid">{flow.map((step, i) => { const Icon = flowIcons[i]; return <div className="flow-unit" key={flowLabels[i]}><div className="step-label"><span>{String(i + 1).padStart(2, '0')}</span>{flowLabels[i]}</div><article className="flow-card"><div className={`node-icon node-${i}`}><Icon size={19} /></div><h3>{step.title}</h3><p>{step.text}</p><div className="node-note"><Check size={13} />{step.note}</div></article>{i < 3 && <div className="connector"><ArrowRight size={15} /></div>}</div> })}</div>
   <div className="insight-box"><div className="insight-icon"><Lightbulb size={18} /></div><div><strong>One thing to keep in mind</strong><p>{brief.constraint === 'Ship in 1 Week (MVP)' ? 'Build the smallest version that lets someone finish the job. Save extras for later.' : brief.constraint === 'High User Drop-off Risk' ? 'Keep each step short, and make it easy to come back if someone leaves.' : brief.constraint === 'Low Trust / First-Time Users' ? 'Before asking someone to act, tell them what will happen and what it might cost.' : 'Things will go wrong sometimes. Make sure people can see what happened and try again safely.'}</p></div><Sparkles size={18} className="insight-sparkle" /></div>
 </div>
}

function EdgeView({ cases, setCases }: { cases: EdgeCase[]; setCases: (cases: EdgeCase[]) => void }) {
 const [custom, setCustom] = useState('')
 const completed = cases.filter((item) => item.checked).length
 function addCase(e: React.FormEvent) { e.preventDefault(); const title = custom.trim(); if (!title) return; setCases([...cases, { id: `custom-${Date.now()}`, title, detail: 'Decide what should happen here before you build.', severity: 'UX Friction', checked: false }]); setCustom('') }
 return <div className="tab-content"><div className="view-heading"><div><div className="eyebrow">THINGS WORTH THINKING ABOUT</div><h2>What could go wrong?</h2><p>These are easy to miss. Decide what should happen in each case.</p></div><div className="small-stamp"><ListChecks size={15} /> CHECKLIST</div></div>
 <div className="progress-card"><div><strong>Your progress</strong><span>{completed}/{cases.length} thought through</span></div><div className="progress-track" role="progressbar" aria-label="Things thought through" aria-valuemin={0} aria-valuemax={cases.length} aria-valuenow={completed}><div style={{ width: `${cases.length ? completed / cases.length * 100 : 0}%` }} /></div><p>Check each one when you have a plan for it.</p></div>
 <div className="case-list">{cases.map((item) => <label className={`case-row ${item.checked ? 'is-checked' : ''}`} key={item.id}><input type="checkbox" checked={item.checked} onChange={() => setCases(cases.map((c) => c.id === item.id ? { ...c, checked: !c.checked } : c))} /><span className="case-copy"><strong>{item.title}</strong><span>{item.detail}</span></span><span className={`severity ${item.severity === 'Critical' ? 'critical' : item.severity === 'Nice-to-Have' ? 'nice' : ''}`}>{item.severity === 'Critical' ? 'Important' : item.severity === 'UX Friction' ? 'Worth a look' : 'Nice to have'}</span></label>)}</div>
 <form className="add-case" onSubmit={addCase}><label className="sr-only" htmlFor="custom-case">Something else to consider</label><Plus size={17} /><input id="custom-case" maxLength={150} placeholder="Add something else to consider..." value={custom} onChange={(e) => setCustom(e.target.value)} /><button type="submit" disabled={!custom.trim()}>Add case <ArrowRight size={15} /></button></form></div>
}

function MetricsView({ brief }: { brief: Brief }) {
 const metrics = getMetrics(brief)
 const items = [{ icon: Target, label: 'IS IT HELPING?', title: metrics.metric, description: 'Start by counting the people who begin and the people who finish.', tag: 'Look for useful results' }, { icon: ShieldCheck, label: 'IS IT CAUSING PROBLEMS?', title: metrics.guardrail, description: 'Keep an eye on this even if more people start using the feature.', tag: 'Watch for unwanted effects' }, { icon: Compass, label: 'TRY IT WITH PEOPLE', title: 'Watch a few people use it', description: metrics.research, tag: 'Learn before you build more' }]
 return <div className="tab-content"><div className="view-heading"><div><div className="eyebrow">FIND OUT WHAT WORKS</div><h2>How will you know?</h2><p>Here are a few useful questions to ask once people try it.</p></div><div className="small-stamp"><Flag size={15} /> YOUR SIGNALS</div></div><div className="metrics-grid">{items.map(({ icon: Icon, label, title, description, tag }) => <article className="metric-card" key={label}><div className="metric-icon"><Icon size={20} /></div><div className="eyebrow">{label}</div><h3>{title}</h3><p>{description}</p><div className="metric-tag"><Check size={14} /> {tag}</div></article>)}</div><div className="insight-box"><div className="insight-icon"><Lightbulb size={18} /></div><div><strong>Start with what you can count.</strong><p>See where you are today, then decide with your team what would be a meaningful improvement.</p></div></div></div>
}

export function ScopeCheck() {
 const [draft, setDraft] = useState<Brief>({ ...initialBrief })
 const [brief, setBrief] = useState<Brief>({ ...initialBrief })
 const [cases, setCases] = useState<EdgeCase[]>(() => getCases(initialBrief))
 const [tab, setTab] = useState<(typeof tabs)[number]>(tabs[0])
 const [copyStatus, setCopyStatus] = useState('')
 function generate(next: Brief = draft) { if (!next.idea.trim() || !next.audience.trim()) return; setBrief({ ...next, idea: next.idea.trim(), audience: next.audience.trim() }); setCases(getCases(next)); setTab(tabs[0]) }
 function loadPreset(next: Brief) { setDraft({ ...next }); generate(next); const menu = document.querySelector<HTMLDetailsElement>('.examples-menu'); if (menu) menu.open = false }
 async function copyBrief() {
  const metrics = getMetrics(brief)
  const text = `# ScopeCheck plan\n\n## Feature idea\n${brief.idea}\n\n## Target user\n${brief.audience}\n\nCategory: ${brief.category}\nConstraint: ${brief.constraint}\n\n## The steps\n${getFlow(brief, 'Happy Path').map((s, i) => `${i + 1}. ${s.title}: ${s.text} ${s.note}.`).join('\n')}\n\n## Things to watch for\n${cases.map(c => `- [${c.checked ? 'x' : ' '}] [${c.severity === 'Critical' ? 'Important' : c.severity === 'UX Friction' ? 'Worth a look' : 'Nice to have'}] ${c.title}: ${c.detail}`).join('\n')}\n\n## How to measure\n- Is it helping? ${metrics.metric}\n- Is it causing problems? ${metrics.guardrail}\n- Try it with people: ${metrics.research}`
  try { await navigator.clipboard.writeText(text); setCopyStatus('Copied to clipboard') } catch { setCopyStatus('Copy unavailable in this browser') }
  window.setTimeout(() => setCopyStatus(''), 3000)
 }
 return <div className="app-shell"><header className="topbar"><div className="brand"><div className="brand-mark"><Check size={20} strokeWidth={2.5} /></div><span>ScopeCheck<span className="green-dot">.</span></span><div className="brand-divider" /><span className="brand-caption">A little clarity for big ideas</span></div><div className="header-actions"><details className="examples-menu"><summary><Sparkles size={15} /> <span>Load Example Brief</span> <ChevronDown size={14} /></summary><div className="example-dropdown"><div className="dropdown-label">START WITH AN EXAMPLE</div>{presets.map((preset) => <button key={preset.name} onClick={() => loadPreset(preset.brief)}><span>{preset.name}</span><ArrowUpRight size={14} /></button>)}</div></details><button className="copy-button" onClick={copyBrief}><Clipboard size={15} /><span>Copy Notion Brief</span></button><span className="copy-status" role="status">{copyStatus}</span></div></header>
 <main className="main-layout"><Sidebar draft={draft} setDraft={setDraft} onGenerate={() => generate()} /><section className="workspace"><div className="workspace-top"><div className="breadcrumb"><span>YOUR WORKSPACE</span><span className="breadcrumb-slash">/</span> YOUR PLAN</div><span className="workspace-ready"><span className="status-dot" /> Ready to explore</span></div><div className="workspace-title-row"><div><div className="title-kicker"><span className="sparkle-kicker"><Sparkles size={14} /></span> YOUR FEATURE, THOUGHT THROUGH</div><h1>From idea to <em>intention.</em></h1><p>A practical plan for building something people can actually use.</p></div><div className="title-decoration" aria-hidden="true"><div><GitBranch size={25} /></div><span>IDEAS IN<br />MOTION</span></div></div>
 <div className="brief-strip"><div className="brief-strip-icon"><FileText size={17} /></div><div className="brief-strip-copy"><span>WORKING BRIEF</span><strong>{brief.idea}</strong></div><div className="brief-tags"><span>{brief.category}</span><span>{brief.constraint}</span></div></div>
 <div className="tabs" role="tablist" aria-label="Plan sections">{tabs.map((item, i) => { const Icon = [GitBranch, ListChecks, Target][i]; return <button role="tab" aria-selected={tab === item} key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}><Icon size={16} />{item}{i === 1 && <span className="tab-count">{cases.length}</span>}</button> })}</div>
 <div role="tabpanel" aria-label={tab}>{tab === tabs[0] ? <FlowView brief={brief} /> : tab === tabs[1] ? <EdgeView cases={cases} setCases={setCases} /> : <MetricsView brief={brief} />}</div><div className="workspace-bottom"><span><BadgeCheck size={15} /> A little help thinking things through.</span><span><CircleHelp size={15} /> YOUR THINKING PARTNER, NOT A RULEBOOK</span></div></section></main></div>
}
