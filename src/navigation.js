export function getCurrentRoute() {
  const basePath = import.meta.env.BASE_URL;
  const pathname = window.location.pathname;

  if (pathname.startsWith(basePath)) {
    return `/${pathname.slice(basePath.length)}`.replace(/\/+$/, '') || '/';
  }

  return pathname.replace(/\/+$/, '') || '/';
}

export function navigateTo(path) {
  const basePath = import.meta.env.BASE_URL;
  const destination = path === '/'
    ? basePath
    : `${basePath}${path.replace(/^\/+/, '')}`;

  window.history.pushState({}, '', destination);
  window.dispatchEvent(new PopStateEvent('popstate'));
}
