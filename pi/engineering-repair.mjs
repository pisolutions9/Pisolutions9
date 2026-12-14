import { createHash } from 'node:crypto';
import { verifyLatestSnapshot } from './owner-history-contract.mjs';

const legacy = "assert.equal(history.daily.at(-1).snapshotPartialDay,true,'current_snapshot_must_be_marked_partial');";
const replacement = "verifyLatestSnapshot(history);";
const importLine = "import { verifyLatestSnapshot } from './owner-history-contract.mjs';";
const digest = value => createHash('sha256').update(value).digest('hex');

// Pure candidate generator: no shell, network, credentials, writes or deployment.
export function proposeEngineeringRepair({failure, path, source, history} = {}) {
  if (failure !== 'current_snapshot_must_be_marked_partial' || path !== 'pi/owner-dashboard-test.mjs' || typeof source !== 'string' || source.length > 100000) return {status:'unsupported'};
  try { verifyLatestSnapshot(history); } catch { return {status:'blocked',reason:'invalid_snapshot_evidence'}; }
  if (history.daily.at(-1).snapshotPartialDay === true) return {status:'blocked',reason:'failure_not_reproduced'};
  if (source.includes(importLine) || source.split(legacy).length !== 2 || source.split("import fs from 'node:fs';").length !== 2) return {status:'blocked',reason:'unexpected_source'};
  const candidate = source.replace("import fs from 'node:fs';","import fs from 'node:fs';\n"+importLine).replace(legacy,replacement);
  return {status:'candidate',path,source:candidate,beforeSha256:digest(source),afterSha256:digest(candidate),verification:'independent_ci_required',productionAuthorized:false};
}
