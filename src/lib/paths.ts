const BASE = import.meta.env.BASE_URL || '/';

function normalizedBase(): string {
  return BASE.endsWith('/') ? BASE : `${BASE}/`;
}

function isExternal(path: string): boolean {
  return /^(?:[a-z]+:)?\/\//i.test(path) || /^(?:mailto|tel):/i.test(path);
}

export function withBase(path: string): string {
  if (!path) return normalizedBase();
  if (path.startsWith('#') || isExternal(path)) return path;

  const [beforeHash, hash = ''] = path.split('#');
  const [pathname, query = ''] = beforeHash.split('?');
  const clean = pathname.replace(/^\/+/, '');
  const base = normalizedBase();

  if (!clean) {
    return `${base}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
  }

  return `${base}${clean}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
}

export function stripBase(pathname: string): string {
  const base = normalizedBase();
  const path = pathname.split(/[?#]/, 1)[0] || '/';

  if (base === '/') {
    return path.startsWith('/') ? path : `/${path}`;
  }

  const baseWithoutSlash = base.slice(0, -1);
  if (path === baseWithoutSlash || path === base) return '/';

  if (path.startsWith(base)) {
    const rest = path.slice(base.length).replace(/^\/+/, '');
    return `/${rest}`;
  }

  return path.startsWith('/') ? path : `/${path}`;
}

export function absoluteUrl(path: string): string {
  const site = import.meta.env.SITE || 'https://debangshuc.github.io';
  const origin = site.endsWith('/') ? site : `${site}/`;
  return new URL(withBase(path), origin).toString();
}
