import assert from 'node:assert/strict'
import test from 'node:test'
import { categories, constraints, getFlow, presets } from './scope.ts'

const states = ['Happy Path', 'Empty / First-Time State', 'Error / Offline State']
const customBrief = {
  idea: 'A reading list for night-shift nurses',
  audience: 'Night-shift nurses',
  category: 'Consumer Mobile',
  constraint: 'High User Drop-off Risk',
}

test('every card in every situation includes the full brief', () => {
  for (const brief of [customBrief, ...presets.map(({ brief }) => brief)]) {
    for (const state of states) {
      const steps = getFlow(brief, state)
      assert.equal(steps.length, 4)
      for (const step of steps) {
        assert.ok(step.title.includes(brief.idea))
        assert.ok(step.text.includes(brief.audience))
        assert.ok(step.text.includes(brief.category))
        assert.ok(step.note.includes(brief.constraint))
      }
    }
  }
})

test('changing each brief field updates all four cards in every situation', () => {
  for (const state of states) {
    const original = getFlow(customBrief, state)
    const variations = [
      { ...customBrief, idea: 'A reading list for school librarians' },
      { ...customBrief, audience: 'School librarians' },
      ...categories.filter((category) => category !== customBrief.category).map((category) => ({ ...customBrief, category })),
      ...constraints.filter((constraint) => constraint !== customBrief.constraint).map((constraint) => ({ ...customBrief, constraint })),
    ]
    for (const variation of variations) {
      getFlow(variation, state).forEach((step, index) => assert.notDeepEqual(step, original[index]))
    }
  }
})
