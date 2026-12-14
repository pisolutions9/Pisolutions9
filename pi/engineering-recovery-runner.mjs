import { proposeEngineeringRepair } from './engineering-repair.mjs';
import { createAutonomousRecovery } from './autonomous-recovery.mjs';

// Isolated recovery adapter. A proposal is never treated as a completed repair.
export async function runEngineeringRecovery(input) {
  let candidate = null;
  const recovery = createAutonomousRecovery({repair: async () => {
    candidate = proposeEngineeringRepair(input);
    return {status:'candidate_pending_independent_verification'};
  }});
  const outcome = await recovery.recover({mission:{id:'isolated-engineering'},error:new Error(input?.failure || 'unknown_failure')});
  return {status:candidate?.status === 'candidate' ? 'candidate_pending_ci' : 'blocked',candidate,trace:outcome.trace,productionAuthorized:false};
}
