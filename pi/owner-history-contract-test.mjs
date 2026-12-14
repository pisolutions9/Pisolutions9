import assert from 'node:assert/strict';
import {verifyLatestSnapshot} from './owner-history-contract.mjs';
const h=(date, finalizedThrough, partial)=>({daily:[{date,...(partial===undefined?{}:{snapshotPartialDay:partial})}],backfill:{autoUpdate:{finalizedThrough}}});
const cases=[
 ['canonical baseline',h('2026-09-21','2026-09-20',true),true],
 ['observed updater output',h('2026-12-13','2026-12-13'),true],
 ['explicit finalized',h('2026-12-13','2026-12-13',false),true],
 ['unmarked partial',h('2026-12-14','2026-12-13'),false],
 ['false partial',h('2026-12-14','2026-12-13',false),false],
 ['marked finalized',h('2026-12-13','2026-12-13',true),false],
 ['future watermark',h('2026-12-12','2026-12-13'),false],
 ['missing watermark',h('2026-12-13',undefined),false]
];
for(const [name,fixture,ok] of cases){if(ok)verifyLatestSnapshot(fixture);else assert.throws(()=>verifyLatestSnapshot(fixture)); console.log('PASS',name);}
assert.throws(()=>assert.equal(cases[1][1].daily.at(-1).snapshotPartialDay,true,'current_snapshot_must_be_marked_partial'));
console.log('Original assertion failure reproduced; candidate contract: 8/8 passed.');
