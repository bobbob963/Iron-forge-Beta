import { groupNotes, shortGroup, type KnowledgeNote } from './knowledge.ts';
import { relatedStages } from './relatedStages.ts';

type Kind = 'subject' | 'group' | 'note';
type Vertex = {
  id: string; title: string; label: string; kind: Kind; group: string;
  x: number; y: number; width: number; height: number; neighbours: Set<string>;
};
type Edge = { a: Vertex; b: Vertex; cross: boolean };

function compactTitle(note: KnowledgeNote) {
  if (note.buttonUrl) return note.title.startsWith('Edexcel') ? 'Pearson specification' : 'OCR past papers';
  return note.title;
}

// Deterministic initial positions keep the map still as a note opens. The short
// relaxation spreads connected notes apart and reserves space for their titles.
export function layoutKnowledge(notes: readonly KnowledgeNote[], subject: string, width: number, height: number) {
  const nodes: Vertex[] = [];
  const edges: Edge[] = [];
  const groups = [...groupNotes(notes)].sort((a, b) => b[1].length - a[1].length);
  const middleX = width / 2, middleY = height / 2 - 10;
  const targets = new Map<string, [number, number]>();
  function node(id: string, title: string, label: string, kind: Kind, group: string, x: number, y: number) {
    const estimated = label.length * (kind === 'note' ? 6.4 : 7.4) + 14;
    const item: Vertex = {
      id, title, label, kind, group, x, y, neighbours: new Set(),
      width: Math.max(62, Math.min(142, estimated)), height: estimated > 142 ? 62 : 48,
    };
    targets.set(id, [x, y]);
    nodes.push(item);
    return item;
  }
  function connect(a: Vertex, b: Vertex, cross = false) {
    a.neighbours.add(b.id);
    b.neighbours.add(a.id);
    edges.push({ a, b, cross });
  }
  const root = node('subject', subject, subject, 'subject', '', middleX, middleY);
  const byId = new Map<string, Vertex>();
  // Alternate large groups on opposite sides of the subject.
  const order = groups.map((_, i) => i % 2 ? Math.ceil(groups.length / 2) + (i - 1) / 2 : i / 2);
  groups.forEach(([name, members], i) => {
    const angle = Math.PI + .31 + 2 * Math.PI * order[i] / groups.length;
    const x = middleX + Math.cos(angle) * width * .265;
    const y = middleY + Math.sin(angle) * height * .262;
    const hub = node('group-' + name, name, shortGroup(name), 'group', name, x, y);
    connect(root, hub);
    members.forEach((note, j) => {
      const theta = angle + j * 2.4;
      const r = 82 + 38 * Math.sqrt(j);
      const item = node(note.id, note.title, compactTitle(note), 'note', name,
        x + Math.cos(theta) * r, y + Math.sin(theta) * r * .78);
      byId.set(item.id, item);
      connect(hub, item);
    });
  });
  for (const [a, b] of relatedStages) {
    const start = byId.get(a), end = byId.get(b);
    if (start && end) connect(start, end, true);
  }

  const gap = Math.max(4, Math.min(26, (width - 660) / 18));
  for (let step = 0; step < 160; step++) {
    const heat = Math.max(0, 1 - step / 132);
    for (const item of nodes) {
      const [x, y] = targets.get(item.id)!;
      const pull = (item.kind === 'note' ? .018 : .14) * heat;
      item.x += (x - item.x) * pull;
      item.y += (y - item.y) * pull;
    }
    for (const { a, b, cross } of edges) {
      const dx = b.x - a.x, dy = b.y - a.y, distance = Math.hypot(dx, dy) || 1;
      const rest = a === root ? width * .25 : cross ? 110 : 123;
      const pull = (distance - rest) / distance * (cross ? .022 : .03) * heat;
      a.x += dx * pull; a.y += dy * pull;
      b.x -= dx * pull; b.y -= dy * pull;
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const overlapX = (a.width + b.width) / 2 + gap - Math.abs(dx);
        const overlapY = (dy > 0 ? a.height : b.height) + gap / 2 - Math.abs(dy);
        if (overlapX > 0 && overlapY > 0) {
          if (overlapX < overlapY * 1.65) {
            const push = (dx < 0 ? -1 : 1) * overlapX * .51;
            a.x -= push; b.x += push;
          } else {
            const push = (dy < 0 ? -1 : 1) * overlapY * .51;
            a.y -= push; b.y += push;
          }
        } else {
          const repulsion = heat * Math.min(.045, 29000 / Math.pow(Math.hypot(dx, dy) + 1, 3));
          a.x -= dx * repulsion; b.x += dx * repulsion;
          a.y -= dy * repulsion; b.y += dy * repulsion;
        }
      }
    }
    for (const item of nodes) {
      const margin = item.width / 2 + 12;
      item.x = Math.max(margin, Math.min(width - margin, item.x));
      // Reserve the bottom corner for the three map controls, including in split view.
      const bottom = item.x + margin > width - 145 ? height - 67 : height;
      item.y = Math.max(23, Math.min(bottom - item.height + 4, item.y));
    }
  }
  return { nodes, edges };
}
