import assert from 'node:assert/strict';
export function verifyLatestSnapshot(history) {
  const latest = history.daily.at(-1);
  const finalized = history.backfill?.autoUpdate?.finalizedThrough;
  assert.match(finalized ?? '', /^\d{4}-\d{2}-\d{2}$/, 'finalized_through_required');
  assert.match(latest?.date ?? '', /^\d{4}-\d{2}-\d{2}$/, 'latest_snapshot_date_required');
  if (latest.date > finalized) {
    assert.equal(latest.snapshotPartialDay, true, 'current_snapshot_must_be_marked_partial');
  } else if (latest.date === finalized) {
    assert.notEqual(latest.snapshotPartialDay, true, 'finalized_snapshot_must_not_be_partial');
  } else {
    assert.fail('finalized_through_exceeds_latest_snapshot');
  }
}
