import type { NavItem } from '../types';

export const navigation = [
  {
    label: 'Projects',
    href: '/projects/',
    match: 'prefix',
  },
  {
    label: 'Log',
    href: '/log/',
    match: 'prefix',
  },
  {
    label: 'Skills',
    href: '/#skills',
  },
  {
    label: 'About',
    href: '/#about',
  },
  {
    label: 'Contact',
    href: '/#contact',
  },
] satisfies NavItem[];
