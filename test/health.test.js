import test from 'node:test'
import assert from 'node:assert/strict'
import { classify } from '../src/api/health.js'
const healthy = { status: 'UP', matchedTables: 17, btreeGist: true, exclusions: true }
for (const [code, body, expected] of [
  [200, healthy, 'ok'],
  [503, {...healthy, status:'DOWN', matchedTables:16}, 'partial'],
  [503, {...healthy, status:'DOWN', exclusions:false}, 'partial'],
  [503, '', 'database'],
  [500, '', 'offline'],
  [200, '<html>', 'invalid'],
  [200, {...healthy, btreeGist:false}, 'invalid']
]) test(code + ' ' + expected, () => assert.equal(classify(code,body), expected))
