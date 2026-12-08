import type { Contribution } from '../types';

export const contributions = [
  {
    project: 'dolthub/dumbodb',
    type: 'PR',
    title: 'fix: handle operator filters on collated index fields',
    url: 'https://github.com/dolthub/dumbodb/pull/164',
    date: '2026-10-28',
    status: 'Merged',
  },
  {
    project: 'dolthub/dumbodb',
    type: 'PR',
    title: 'fix: allow cloning from backup URLs',
    url: 'https://github.com/dolthub/dumbodb/pull/163',
    date: '2026-10-27',
    status: 'Merged',
  },
  {
    project: 'dolthub/dumbodb',
    type: 'PR',
    title: 'fix: require explicit --data-dir',
    url: 'https://github.com/dolthub/dumbodb/pull/162',
    date: '2026-10-27',
    status: 'Merged',
  },
  {
    project: 'dolthub/dumbodb',
    type: 'PR',
    title: 'fix: honor ignoreUnknownIndexOptions in createIndexes',
    url: 'https://github.com/dolthub/dumbodb/pull/161',
    date: '2026-10-27',
    status: 'Merged',
  },
  {
    project: 'dolthub/dumbodb',
    type: 'PR',
    title: 'Fix .gitignore pattern for dumbodb binary',
    url: 'https://github.com/dolthub/dumbodb/pull/149',
    date: '2026-10-23',
    status: 'Merged',
  },
] satisfies Contribution[];
