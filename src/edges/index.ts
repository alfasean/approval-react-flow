import type { Edge, EdgeTypes } from '@xyflow/react';

export const initialEdges: Edge[] = [
  { id: 'a->c', source: 'a', target: 'c', animated: true },
  { id: 'b->d', source: 'b', target: 'd' },
  { id: 'c->d', source: 'c', target: 'd', animated: true },
  { id: 'd->e', source: 'd', target: 'e', animated: true },
  { id: 'e->f', source: 'e', target: 'f', animated: true },
  { id: 'f->a', source: 'f', target: 'a', animated: true },
  { id: 'a->b', source: 'a', target: 'b', animated: true },
];

export const edgeTypes = {
  // Add your custom edge types here!
} satisfies EdgeTypes;
