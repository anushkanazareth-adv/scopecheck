export type Category = 'Consumer Mobile' | 'B2B SaaS' | 'D2C E-Commerce' | 'Fintech'
export type Constraint = 'Ship in 1 Week (MVP)' | 'High User Drop-off Risk' | 'Low Trust / First-Time Users' | 'Complex Edge Cases'
export type Brief = { idea: string; audience: string; category: Category; constraint: Constraint }
export type EdgeCase = { id: string; title: string; detail: string; severity: 'Critical' | 'UX Friction' | 'Nice-to-Have'; checked: boolean }
type Step = { title: string; text: string; note: string }
type Case = [title: string, detail: string]
type Profile = { patterns: RegExp[]; happy: Step[]; first: Step[]; error: Step[]; cases: [Case, Case, Case]; metric: string; guardrail: string; researchTask: string }

export const categories: Category[] = ['Consumer Mobile', 'B2B SaaS', 'D2C E-Commerce', 'Fintech']
export const constraints: Constraint[] = ['Ship in 1 Week (MVP)', 'High User Drop-off Risk', 'Low Trust / First-Time Users', 'Complex Edge Cases']
export const presets: { name: string; brief: Brief }[] = [
  { name: 'D2C Skincare Referral Loop', brief: { idea: 'A referral loop that rewards customers for sharing their skincare favorites', audience: 'Skincare shoppers and their friends', category: 'D2C E-Commerce', constraint: 'Low Trust / First-Time Users' } },
  { name: 'B2B SaaS Onboarding Checklist', brief: { idea: 'An onboarding checklist that helps new teams reach their first project milestone', audience: 'New workspace admins and their teams', category: 'B2B SaaS', constraint: 'High User Drop-off Risk' } },
  { name: 'UPI Split-Bill Reminder', brief: { idea: 'One-tap group bill split for late-night cab rides', audience: 'College students & young commuters', category: 'Fintech', constraint: 'Complex Edge Cases' } },
]
export const initialBrief = presets[2].brief

const profiles: Record<string, Profile> = {
  split: {
    patterns: [/\bsplit(?:ting|s)?\b/i, /\b(?:split[ -]?bill|group bill|divide the bill)\b/i],
    happy: [
      { title: 'Offer to split the bill', text: 'Show the split option when people are looking at the bill—not buried in a menu.', note: 'Start where the bill is' },
      { title: 'Add the people and amount', text: 'Let someone enter the total, pick who owes a share, and adjust each amount.', note: 'Show the math as they go' },
      { title: 'Check the split', text: 'Make sure the shares add up to the total before anyone sends a request.', note: 'Catch mistakes before sending' },
      { title: 'Show who owes what', text: 'Show each person’s share and whether their request was actually sent.', note: 'Make the next step clear' },
    ],
    first: [
      { title: 'Explain the split', text: 'Tell people they can divide a bill and share what each person owes.', note: 'No payment until they choose' },
      { title: 'Help them get started', text: 'Start with a simple example and let them add people and a total.', note: 'Keep the first step small' },
      { title: 'Check the details', text: 'Point out missing people or amounts before they send anything.', note: 'Explain what is missing' },
      { title: 'Confirm what happened', text: 'Show who received a request and what the sender can do next.', note: 'Do not promise delivery early' },
    ],
    error: [
      { title: 'Keep the bill handy', text: 'Let people return to the split even if their connection drops.', note: 'Keep the bill easy to find' },
      { title: 'Keep the details', text: 'Do not erase the total, people, or shares after a failed attempt.', note: 'Keep their work' },
      { title: 'Check before retrying', text: 'Find out whether a request or payment went through before sending it again.', note: 'Avoid duplicate charges' },
      { title: 'Show the real status', text: 'Say which requests were sent, which failed, and how to retry safely.', note: 'Never guess that it worked' },
    ],
    cases: [['A payment or request is interrupted', 'Keep the bill details and check its status before offering a retry.'], ['Someone is charged or asked to pay twice', 'Check for an existing request or payment before sending another.'], ['The shares do not add up', 'Show the difference and let the sender fix it before sending.']],
    metric: 'Of people who start a split, how many successfully send it?', guardrail: 'How often do duplicate requests or payment disputes happen?', researchTask: 'split a sample bill and explain who owes what',
  },
  payment: {
    patterns: [/\b(?:pay|pays|paid|payment|payments|paying|checkout|transaction|transactions|money|upi|refund|refunds|charge|charges)\b/i],
    happy: [
      { title: 'Show the payment option', text: 'Offer payment beside the thing the person is paying for, with the total in view.', note: 'Make the price easy to find' },
      { title: 'Choose how to pay', text: 'Let them review the amount and choose a payment method before they commit.', note: 'Show any fees up front' },
      { title: 'Check before charging', text: 'Check the amount and payment details, then make sure a retry cannot charge twice.', note: 'Do not charge twice' },
      { title: 'Confirm the result', text: 'Say whether the payment went through and show a receipt or next step.', note: 'Show the actual status' },
    ],
    first: [
      { title: 'Explain the payment', text: 'Show what the payment is for and when the person will be charged.', note: 'Be clear before asking' },
      { title: 'Help them choose', text: 'Explain the available payment methods and show the full amount.', note: 'No surprise fees' },
      { title: 'Check the details', text: 'Point out missing or invalid information before they try to pay.', note: 'Explain how to fix it' },
      { title: 'Confirm the result', text: 'Show a receipt when the payment succeeds, or explain what happens next.', note: 'Do not imply success early' },
    ],
    error: [
      { title: 'Keep the purchase visible', text: 'Let the person return to what they were paying for.', note: 'Keep their place' },
      { title: 'Keep their choices', text: 'Keep the order and selected method where it is safe to do so.', note: 'Do not expose payment details' },
      { title: 'Check the payment status', text: 'Check whether the payment went through before allowing another attempt.', note: 'Prevent a second charge' },
      { title: 'Explain the next step', text: 'Say what is known, what is still pending, and where to get help.', note: 'Do not guess at the result' },
    ],
    cases: [['A payment times out', 'Check whether it went through before asking the person to try again.'], ['A payment is submitted twice', 'Make retries safe so one purchase cannot become two charges.'], ['The amount or fee changes', 'Show the updated total and ask the person to confirm it.']],
    metric: 'Of people who start paying, how many complete a payment?', guardrail: 'How often are people charged twice or dispute a payment?', researchTask: 'review a total and explain when they would be charged',
  },
  referral: {
    patterns: [/\b(?:referral|referrals|refer|refers|referred|invite|invites|invitation|invitations|share|shares|sharing)\b/i],
    happy: [
      { title: 'Offer a reason to share', text: 'Show the invitation where someone already enjoys the product, and explain any reward.', note: 'Make the offer easy to understand' },
      { title: 'Let them choose who to invite', text: 'Give them a link or sharing option they can choose to send themselves.', note: 'Never contact friends without asking' },
      { title: 'Check the offer', text: 'Show any limits and check whether the invitation or reward is still valid.', note: 'Be upfront about the rules' },
      { title: 'Show what happens next', text: 'Tell the sender what was shared and when a reward, if any, will be earned.', note: 'Do not promise a reward early' },
    ],
    first: [
      { title: 'Explain the invitation', text: 'Say who gets what, and what a friend needs to do for any reward.', note: 'Put the rules in plain sight' },
      { title: 'Preview the message', text: 'Let the sender see or edit the message before sharing it.', note: 'Ask before contacting anyone' },
      { title: 'Check the link', text: 'Make sure the invitation is valid and explain any restrictions.', note: 'No hidden conditions' },
      { title: 'Show the next step', text: 'Confirm the link was copied or the share action was opened; do not claim it was sent unless you know.', note: 'Be honest about what happened' },
    ],
    error: [
      { title: 'Keep the offer visible', text: 'Let the sender return to the same invitation if sharing fails.', note: 'Keep their place' },
      { title: 'Keep their message', text: 'Keep any message they wrote so they do not have to start over.', note: 'Keep their edits' },
      { title: 'Explain what went wrong', text: 'Say if the link expired or sharing could not open, and offer another way to share.', note: 'Offer a working alternative' },
      { title: 'Avoid false confirmation', text: 'Only say an invitation was sent when you can actually confirm it.', note: 'Do not send it twice' },
    ],
    cases: [['A friend opens an expired link', 'Explain that it has expired and give them a way to request a new one.'], ['A friend is not eligible for the offer', 'Show the reason before they spend time signing up or buying.'], ['The same friend is invited more than once', 'Explain which invitation counts and avoid granting duplicate rewards.']],
    metric: 'Of people who share an invitation, how many bring a friend who joins or buys?', guardrail: 'How often do people report unwanted invitations or unsubscribe?', researchTask: 'explain the offer and decide whether they would share it',
  },
  onboarding: {
    patterns: [/\b(?:onboard(?:ing)?|sign[ -]?up|register|registration|new users?|first[ -]time|checklist)\b/i],
    happy: [
      { title: 'Welcome the new person', text: 'Tell them what they can accomplish first and roughly how long it will take.', note: 'Give them a reason to continue' },
      { title: 'Ask for the essentials', text: 'Start with the few details needed for their first useful task; leave the rest for later.', note: 'Keep the first step short' },
      { title: 'Check what they need', text: 'Check required details or permissions and explain how to fix anything missing.', note: 'Do not make them guess' },
      { title: 'Get them to a first win', text: 'Show what they completed and point them to the next useful thing they can do.', note: 'Make progress visible' },
    ],
    first: [
      { title: 'Say where to start', text: 'Show a short welcome and one clear first action, not a blank screen.', note: 'Keep it friendly and brief' },
      { title: 'Walk through one task', text: 'Use an example or a short hint to help them complete the first step.', note: 'Let them skip what is optional' },
      { title: 'Check what is missing', text: 'Explain why any required detail is needed before asking for it.', note: 'Ask only for what is needed' },
      { title: 'Show their progress', text: 'Mark the finished step and show what they can do next.', note: 'Let them return later' },
    ],
    error: [
      { title: 'Bring them back', text: 'Let them return to the last step they reached.', note: 'Do not make them start over' },
      { title: 'Keep their answers', text: 'Keep the details they already entered when a step fails.', note: 'Save their work' },
      { title: 'Explain the problem', text: 'Point to the field or permission that needs attention and say how to fix it.', note: 'Use a helpful error message' },
      { title: 'Help them continue', text: 'Offer a retry or a way to get help without losing their place.', note: 'Keep the next step obvious' },
    ],
    cases: [['Someone leaves halfway through', 'Save their progress so they can pick up where they left off.'], ['A required permission is missing', 'Explain who can grant access and let them continue with what they can do.'], ['A teammate already finished a step', 'Show the latest progress rather than asking everyone to repeat it.']],
    metric: 'Of new people who start, how many finish their first useful task?', guardrail: 'How many people leave before finishing or ask for help?', researchTask: 'sign up or complete their first task without coaching',
  },
  ai: {
    patterns: [/\b(?:ai|artificial intelligence|llm|chatbot|assistant|generat(?:e|es|ing|ion)|summari[sz](?:e|es|ing|ation)|prompt)\b/i],
    happy: [
      { title: 'Offer help at the right time', text: 'Put the AI option beside the task it helps with and say what it can do.', note: 'Be clear that AI is involved' },
      { title: 'Let them ask or provide details', text: 'Give an example request and let the person decide what information to share.', note: 'Avoid asking for sensitive details' },
      { title: 'Check the response', text: 'Show that the answer may be wrong and give people a way to review it before using it.', note: 'Do not present guesses as facts' },
      { title: 'Let them use or change it', text: 'Make it easy to edit, retry, or discard the result.', note: 'Keep the person in control' },
    ],
    first: [
      { title: 'Explain what AI can do', text: 'Give a concrete example and explain that results need a human check.', note: 'Set realistic expectations' },
      { title: 'Offer an example request', text: 'Give them a starting prompt they can change, without demanding private information.', note: 'Make it easy to begin' },
      { title: 'Explain how details are used', text: 'Tell them what information will be sent before they submit it.', note: 'Ask before sharing data' },
      { title: 'Show the result', text: 'Let them edit or discard the answer instead of applying it automatically.', note: 'A person gets the final say' },
    ],
    error: [
      { title: 'Keep the task available', text: 'Let people continue without AI if the service is unavailable.', note: 'Offer a manual option' },
      { title: 'Keep their request', text: 'Preserve their prompt so they can retry without retyping it.', note: 'Keep their work' },
      { title: 'Say what happened', text: 'Explain if the answer could not be generated or was cut off.', note: 'Do not pass off a partial answer' },
      { title: 'Offer a safe retry', text: 'Let them retry, edit the request, or leave without applying a result.', note: 'Never pretend it succeeded' },
    ],
    cases: [['The answer is wrong or made up', 'Make it easy to check, edit, or discard the answer before using it.'], ['The person enters private information', 'Warn them before sending it and explain how the information is used.'], ['The AI service is slow or unavailable', 'Keep the request and offer a retry or a way to continue without AI.']],
    metric: 'Of people who ask for AI help, how many use an answer after reviewing it?', guardrail: 'How often do people discard answers or report incorrect or unsafe results?', researchTask: 'review an AI answer and decide what they would trust or change',
  },
  search: {
    patterns: [/\b(?:search|searches|searching|find|finding|filter|filters|lookup|look[ -]?up)\b/i],
    happy: [
      { title: 'Make search easy to find', text: 'Put the search box near the things people are trying to find.', note: 'Use a familiar label' },
      { title: 'Let them describe what they need', text: 'Accept a few useful words and offer filters only when they help narrow results.', note: 'Show an example search' },
      { title: 'Find matching results', text: 'Look for relevant matches and explain any filters that are limiting the list.', note: 'Make results easy to scan' },
      { title: 'Help them choose a result', text: 'Show enough detail to pick the right result and make it easy to get back to the list.', note: 'Keep their search intact' },
    ],
    first: [
      { title: 'Show what can be searched', text: 'Give a short example of the kinds of things someone can find.', note: 'Avoid a blank box with no hint' },
      { title: 'Help with the first search', text: 'Offer a sample search they can change instead of making them guess the right words.', note: 'Keep it simple' },
      { title: 'Explain an empty list', text: 'If there are no matches, suggest a spelling change or fewer filters.', note: 'Give them something to try' },
      { title: 'Keep the way back clear', text: 'Let them open a result and return to the same search.', note: 'Remember their search' },
    ],
    error: [
      { title: 'Keep the search visible', text: 'Leave the search box and their words on screen if results cannot load.', note: 'Keep their search' },
      { title: 'Keep their filters', text: 'Do not erase the filters they already chose.', note: 'Keep their choices' },
      { title: 'Explain the problem', text: 'Say the results could not load; do not confuse an error with zero matches.', note: 'Be clear about the problem' },
      { title: 'Offer a retry', text: 'Let them try again or browse without losing their search.', note: 'Give them another way forward' },
    ],
    cases: [['A search returns no matches', 'Suggest another term or fewer filters instead of showing a dead end.'], ['Results fail to load', 'Keep the search and say there was a problem, not that nothing exists.'], ['A result is outdated or unavailable', 'Explain what changed and help the person return to the list.']],
    metric: 'Of people who search, how many open a useful result?', guardrail: 'How often do searches return no results or end without a useful click?', researchTask: 'find a specific item and tell you whether the results helped',
  },
  reminder: {
    patterns: [/\b(?:remind|reminds|reminder|reminders|notification|notifications|notify|notifies|notifying|alert|alerts|nudge|nudges)\b/i],
    happy: [
      { title: 'Offer a helpful reminder', text: 'Suggest a reminder when there is a clear task or date to remember.', note: 'Explain what it is for' },
      { title: 'Let them choose when', text: 'Let the person choose when and how they want to be reminded.', note: 'Do not turn it on silently' },
      { title: 'Check the details', text: 'Check the time and notification permission before scheduling anything.', note: 'Show the chosen time' },
      { title: 'Confirm the reminder', text: 'Show when it is scheduled and how to change or cancel it.', note: 'Do not claim it was delivered yet' },
    ],
    first: [
      { title: 'Explain the reminder', text: 'Say what the reminder is about and why it might be useful.', note: 'Let people choose' },
      { title: 'Pick a time', text: 'Offer a sensible time they can change or skip.', note: 'No surprise messages' },
      { title: 'Ask for permission', text: 'Explain why notifications are needed before asking for permission.', note: 'Offer another option if declined' },
      { title: 'Show the plan', text: 'Confirm the time and show how to turn the reminder off.', note: 'Make changes easy' },
    ],
    error: [
      { title: 'Keep the task visible', text: 'Let the person find the task even if reminders are unavailable.', note: 'Do not hide the task' },
      { title: 'Keep their choices', text: 'Keep the reminder time they chose if scheduling fails.', note: 'Do not make them re-enter it' },
      { title: 'Explain the issue', text: 'Say if notifications are blocked or the reminder could not be scheduled.', note: 'Offer a way to fix it' },
      { title: 'Show the real status', text: 'Only say it is scheduled once that is confirmed; offer a retry or another option.', note: 'No false confirmations' },
    ],
    cases: [['Notifications are turned off', 'Explain how to turn them on, or offer another way to remember.'], ['The reminder arrives too late or more than once', 'Check the scheduled time and avoid sending duplicates.'], ['The task is already complete', 'Cancel the reminder so people are not bothered unnecessarily.']],
    metric: 'Of people who set a reminder, how many complete the task afterward?', guardrail: 'How often do people turn reminders off or report too many messages?', researchTask: 'set a reminder and explain when and how they expect to hear about it',
  },
}

const categoryCases: Record<Category, Case> = {
  'Consumer Mobile': ['The phone is offline', 'Keep what the person entered and let them try again when they reconnect.'],
  'B2B SaaS': ['A teammate does not have access', 'Explain who can grant access and what they can still do.'],
  'D2C E-Commerce': ['An offer or item is no longer available', 'Say what changed before the customer makes a decision.'],
  'Fintech': ['Important details do not match', 'Show the mismatch and let the person fix it before anything is sent or charged.'],
}
const constraintCases: Record<Constraint, Case> = {
  'Ship in 1 Week (MVP)': ['The team cannot build every part yet', 'Choose the smallest useful version and offer a clear workaround for the rest.'],
  'High User Drop-off Risk': ['Someone leaves before finishing', 'Keep their progress and make it easy to pick up where they stopped.'],
  'Low Trust / First-Time Users': ['Someone is unsure what will happen', 'Explain what happens before they act, including any cost or commitment.'],
  'Complex Edge Cases': ['The information is incomplete or conflicting', 'Point out exactly what needs fixing and keep the rest of their work.'],
}
const fallback: Profile = {
  patterns: [],
  happy: [
    { title: 'Show where to start', text: 'Put the feature near the task it helps with, and say what it does in one sentence.', note: 'Make it easy to find' },
    { title: 'Let them take the first step', text: 'Ask for only what is needed to get started, and show a clear next button.', note: 'Keep the first step small' },
    { title: 'Check the details', text: 'Point out anything missing before the person moves on.', note: 'Explain how to fix it' },
    { title: 'Say what happened', text: 'Confirm what actually happened and show what the person can do next.', note: 'Do not leave them guessing' },
  ],
  first: [
    { title: 'Explain what this does', text: 'Give a short example of how this feature helps before asking someone to begin.', note: 'Start with the benefit' },
    { title: 'Help them begin', text: 'Show one clear first step and a useful example if they need one.', note: 'Keep it simple' },
    { title: 'Explain what is needed', text: 'Say why you need any required details before asking for them.', note: 'Ask for less' },
    { title: 'Show what comes next', text: 'Tell them what they just did and offer a clear next step.', note: 'Make progress visible' },
  ],
  error: [
    { title: 'Help them get back', text: 'Keep the task easy to find if something goes wrong.', note: 'Keep their place' },
    { title: 'Keep their work', text: 'Do not erase information they already entered after a failed attempt.', note: 'Avoid starting over' },
    { title: 'Say what went wrong', text: 'Explain the problem in plain words and tell them what they can do.', note: 'Give a useful next step' },
    { title: 'Offer a safe retry', text: 'Let them try again or get help, and only confirm success when it actually happened.', note: 'Do not guess at the result' },
  ],
  cases: [['The action fails halfway through', 'Keep their work and offer a safe way to try again.'], ['Someone enters incomplete information', 'Point out what is missing and explain how to fix it.'], ['Someone changes their mind', 'Let them go back or cancel without losing their work.']],
  metric: 'Of people who start, how many finish the main task?', guardrail: 'How many people get stuck, give up, or ask for help?', researchTask: 'try the main task and tell you what they expect to happen',
}

function matchingProfiles(idea: string): Profile[] {
  return Object.values(profiles)
    .map((profile, order) => ({ profile, order, score: profile.patterns.reduce((score, pattern) => score + Number(pattern.test(idea)), 0) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map(({ profile }) => profile)
}

export function getFlow(brief: Brief, state: string): Step[] {
  const profile = matchingProfiles(brief.idea)[0] ?? fallback
  const steps = state === 'Empty / First-Time State' ? profile.first : state === 'Error / Offline State' ? profile.error : profile.happy
  const categoryTips: Record<Category, [string, string, string, string]> = {
    'Consumer Mobile': ['Make the starting point easy to find on a phone.', 'Keep the controls easy to use on a small screen.', 'Keep their work if the connection drops.', 'Make the result easy to find again on their phone.'],
    'B2B SaaS': ['Show it where people already work with their team.', 'Make it clear who can take this action.', 'Check access before changing shared work.', 'Show teammates what changed when it affects them.'],
    'D2C E-Commerce': ['Put it where shoppers would expect to find it.', 'Make any offer or cost clear before they continue.', 'Check that any item or offer is still available.', 'Show what happens next, including any relevant order or offer details.'],
    'Fintech': ['Show it alongside the relevant account or money task.', 'Make any amounts or costs clear before someone acts.', 'Check important details before sending or charging anything.', 'Show the actual status of any money-related action.'],
  }
  const constraintTips: Record<Constraint, [string, string, string, string]> = {
    'Ship in 1 Week (MVP)': ['Start with one clear entry point', 'Build only the essential action', 'Check only what is needed to proceed safely', 'Show one clear result'],
    'High User Drop-off Risk': ['Make the first step easy to spot', 'Keep this step short', 'Keep their progress if they leave', 'Give them a clear next step'],
    'Low Trust / First-Time Users': ['Explain what this does before asking', 'Make any commitment clear', 'Explain why details are needed', 'Be honest about what happened'],
    'Complex Edge Cases': ['Make it easy to return', 'Keep their work if something goes wrong', 'Check for incomplete or conflicting details', 'Offer a safe way to recover'],
  }
  const idea = brief.idea.trim()
  const audience = brief.audience.trim()
  return steps.map((step, index) => ({
    title: `${step.title} — ${idea}`,
    text: `For ${audience} (${brief.category}): ${step.text} ${categoryTips[brief.category][index]}`,
    note: `${step.note}. ${constraintTips[brief.constraint][index]} (${brief.constraint})`,
  }))
}

export function getCases(brief: Brief): EdgeCase[] {
  const matches = matchingProfiles(brief.idea)
  const profile = matches[0] ?? fallback
  const entries: [Case, EdgeCase['severity']][] = [
    [profile.cases[0], 'Critical'], [profile.cases[1], 'Critical'],
    [constraintCases[brief.constraint], 'UX Friction'], [categoryCases[brief.category], 'UX Friction'],
    [matches[1]?.cases[0] ?? profile.cases[2], 'UX Friction'],
    [['Someone needs a hand', 'Put a short explanation or a way to get help close to the task.'], 'Nice-to-Have'],
  ]
  return entries.map(([[title, detail], severity], i) => ({ id: `case-${i}`, title, detail, severity, checked: false }))
}

export function getMetrics(brief: Brief) {
  const match = matchingProfiles(brief.idea)[0]
  const profile = match ?? fallback
  const research: Record<Constraint, string> = {
    'Ship in 1 Week (MVP)': `Show a rough version to five people from your intended audience (${brief.audience}). Ask them to ${profile.researchTask}.`,
    'High User Drop-off Risk': `Watch five people from your intended audience (${brief.audience}) try to ${profile.researchTask}. Notice where they pause or leave.`,
    'Low Trust / First-Time Users': `Ask five first-time users from your intended audience (${brief.audience}) to ${profile.researchTask}. Listen for anything that feels unclear or risky.`,
    'Complex Edge Cases': `Ask five people from your intended audience (${brief.audience}) to ${profile.researchTask}, then see what they do when something goes wrong.`,
  }
  const categoryMetrics: Record<Category, { metric: string; guardrail: string }> = {
    'Consumer Mobile': { metric: 'Of people who open the feature on their phone, how many finish the main task?', guardrail: 'How many people leave the task unfinished or uninstall after trying it?' },
    'B2B SaaS': { metric: 'Of teams that try the feature, how many complete the main task?', guardrail: 'How often do people get blocked by access or ask their team for help?' },
    'D2C E-Commerce': { metric: 'Of shoppers who try the feature, how many complete the main task?', guardrail: 'How often do shoppers abandon the task or contact support?' },
    'Fintech': { metric: 'Of people who start the task, how many finish it successfully?', guardrail: 'How often do people report errors or contact support after using it?' },
  }
  return { ...(match ? { metric: profile.metric, guardrail: profile.guardrail } : categoryMetrics[brief.category]), research: research[brief.constraint] }
}
