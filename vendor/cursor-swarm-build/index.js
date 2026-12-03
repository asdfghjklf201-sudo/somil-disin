import { resolveCursor } from './cursor.js';
import { createHud, DEFAULT_LABELS } from './hud.js';
import { collectLayers } from './layers.js?v=20261203-3';
import { hideLayers, startPlayer } from './player.js?v=20261203-3';
export { countChanges, createReplayGate } from './replay-gate.js';
/** Lets web fonts and the first layout settle before the page is measured. */
const SETTLE_MS = 250;
const SPEEDS = [1, 2, 4];
const DEFAULT_Z_INDEX = 2147483000;
const noop = () => undefined;
/** Only one intro runs at a time: starting another ends the one still playing. */
let endCurrent = noop;
/**
 * Hides everything under `root`, then lets a swarm of named cursors scan and rebuild it layer by
 * layer. Returns at once; await `finished` to know when the page is whole again. Esc skips it.
 */
export function buildIntro(root, options = {}) {
    const { respectReducedMotion = true, hud: showHud = true, zIndex = DEFAULT_Z_INDEX } = options;
    const labels = { ...DEFAULT_LABELS, ...options.labels };
    endCurrent();
    const cursor = resolveCursor(options.cursor);
    const layers = collectLayers(root);
    if (layers.length === 0 || (respectReducedMotion && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        return { skip: noop, finished: Promise.resolve() };
    }
    let speed = options.speed ?? 1;
    let tour = options.tour ?? true;
    let progress = { phase: 'scanning', done: 0, total: layers.length, agents: 0 };
    let player = null;
    let hud = null;
    let timer;
    let over = false;
    let release = noop;
    const finished = new Promise((resolve) => {
        release = resolve;
    });
    const show = hideLayers(layers);
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = `position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:${zIndex}`;
    document.body.append(canvas);
    const render = () => hud?.update({ progress, speed, tour });
    const end = () => {
        if (over)
            return;
        over = true;
        window.clearTimeout(timer);
        window.removeEventListener('keydown', onKey);
        player?.stop();
        show();
        hud?.destroy();
        canvas.remove();
        if (endCurrent === end)
            endCurrent = noop;
        release();
    };
    endCurrent = end;
    const skip = () => end();
    function onKey(event) {
        if (event.key === 'Escape')
            skip();
    }
    window.addEventListener('keydown', onKey);
    if (showHud) {
        hud = createHud(labels, {
            onTour: () => {
                tour = !tour;
                player?.setTour(tour);
                render();
            },
            onSpeed: () => {
                speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length] ?? 1;
                player?.setSpeed(speed);
                render();
            },
            onSkip: skip,
        }, zIndex + 1);
        render();
    }
    void document.fonts.ready.then(() => {
        if (over)
            return;
        timer = window.setTimeout(() => {
            player = startPlayer({
                canvas,
                layers,
                speed,
                tour,
                cursor,
                onProgress: (next) => {
                    progress = next;
                    options.onProgress?.(next);
                    render();
                },
                onTourOff: () => {
                    tour = false;
                    render();
                },
                onEnd: end,
            });
        }, SETTLE_MS);
    });
    return { skip, finished };
}
