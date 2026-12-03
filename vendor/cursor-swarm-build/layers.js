/** Past this many, the smallest layers are left alone and simply stay visible. */
const MAX_LAYERS = 260;
const MEDIA = new Set(['img', 'video', 'svg', 'canvas', 'picture', 'iframe']);
const SIDES = ['Top', 'Right', 'Bottom', 'Left'];
const isStyled = (node) => node instanceof HTMLElement || node instanceof SVGElement;
const toBox = (rect) => ({
    x: rect.left + window.scrollX,
    y: rect.top + window.scrollY,
    w: rect.width,
    h: rect.height,
});
function isTransparent(color) {
    if (color === 'transparent')
        return true;
    const alpha = /[,/]\s*([\d.]+)\s*\)$/.exec(color);
    return alpha ? Number.parseFloat(alpha[1] ?? '1') === 0 : false;
}
function hasLook(style) {
    if (style.backgroundImage !== 'none' || style.boxShadow !== 'none')
        return true;
    if (!isTransparent(style.backgroundColor))
        return true;
    return SIDES.some((side) => Number.parseFloat(style.getPropertyValue(`border-${side.toLowerCase()}-width`)) > 0 &&
        style.getPropertyValue(`border-${side.toLowerCase()}-style`) !== 'none');
}
/** The part of an element its own text covers, leaving out its child elements. */
function textArea(element) {
    const range = document.createRange();
    let area = null;
    let chars = 0;
    for (const node of element.childNodes) {
        const text = node.textContent?.trim() ?? '';
        if (node.nodeType !== Node.TEXT_NODE || !text)
            continue;
        range.selectNodeContents(node);
        const box = toBox(range.getBoundingClientRect());
        chars += text.length;
        area = area
            ? {
                x: Math.min(area.x, box.x),
                y: Math.min(area.y, box.y),
                w: Math.max(area.x + area.w, box.x + box.w) - Math.min(area.x, box.x),
                h: Math.max(area.y + area.h, box.y + box.h) - Math.min(area.y, box.y),
            }
            : box;
    }
    return area ? { box: area, chars } : null;
}
function classify(element) {
    const style = getComputedStyle(element);
    const frame = toBox(element.getBoundingClientRect());
    if (frame.w < 2 || frame.h < 2)
        return null;
    const rtl = style.direction === 'rtl';
    if (MEDIA.has(element.localName))
        return { element, kind: 'media', box: frame, frame, chars: 0, rtl };
    const text = textArea(element);
    if (hasLook(style))
        return { element, kind: 'box', box: frame, frame, chars: text?.chars ?? 0, rtl };
    return text ? { element, kind: 'text', box: text.box, frame, chars: text.chars, rtl } : null;
}
function walk(parent, found) {
    for (const child of parent.children) {
        if (!isStyled(child))
            continue;
        const style = getComputedStyle(child);
        if (style.display === 'none' || style.visibility === 'hidden')
            continue;
        const layer = classify(child);
        if (layer)
            found.push(layer);
        if (layer?.kind !== 'media')
            walk(child, found);
    }
}
/** Every layer under `root` (or marked `[data-swarm-stage]` sections), in reading order. */
export function collectLayers(root) {
    const found = [];
    const stages = root.querySelectorAll('[data-swarm-stage]');
    if (stages.length > 0) {
        for (const stage of stages) {
            const style = getComputedStyle(stage);
            if (style.display === 'none' || style.visibility === 'hidden')
                continue;
            walk(stage, found);
        }
    }
    else {
        walk(root, found);
    }
    if (found.length <= MAX_LAYERS)
        return found;
    const area = (layer) => layer.frame.w * layer.frame.h;
    const keep = new Set([...found].sort((a, b) => area(b) - area(a)).slice(0, MAX_LAYERS));
    return found.filter((layer) => keep.has(layer));
}
