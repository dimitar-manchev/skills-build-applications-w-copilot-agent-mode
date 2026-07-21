export function buildApiUrl(resource) {
  const apiPath = `/api/${resource}`;
  const hostname = typeof window !== 'undefined' ? window.location.hostname : '';

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return apiPath;
  }

  const codespaceMatch = hostname.match(/^([a-z0-9-]+)-(?:5173|8000)\.app\.github\.dev$/i);
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME || codespaceMatch?.[1] || '';

  if (codespaceName && hostname.includes('app.github.dev')) {
    return `https://${codespaceName}-8000.app.github.dev/api/${resource}`;
  }

  if (hostname.includes('-5173.')) {
    const apiHost = hostname.replace('-5173.', '-8000.');
    return `https://${apiHost}/api/${resource}`;
  }

  return apiPath;
}
