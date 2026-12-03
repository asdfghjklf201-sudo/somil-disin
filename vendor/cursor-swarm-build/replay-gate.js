/** Items added, removed or changed between two snapshots. */
export function countChanges(before, after) {
    let changed = 0;
    for (const [id, fingerprint] of after)
        if (before.get(id) !== fingerprint)
            changed += 1;
    for (const id of before.keys())
        if (!after.has(id))
            changed += 1;
    return changed;
}
/**
 * Decides when the intro is worth replaying: the first time for a key (a page, a site...), and
 * again only once at least `threshold` items changed since it last played. Small edits show the
 * page straight away. State lives in memory, so a reload starts over.
 */
export function createReplayGate(threshold = 3) {
    const played = new Map();
    return {
        shouldPlay: (key, current) => {
            const before = played.get(key);
            return !before || countChanges(before, current) >= threshold;
        },
        markPlayed: (key, current) => {
            played.set(key, current);
        },
    };
}
