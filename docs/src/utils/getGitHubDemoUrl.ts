import kebabCase from 'es-toolkit/compat/kebabCase';

let warned: Set<string>;
if (process.env.NODE_ENV !== 'production') {
  warned = new Set();
}

function warnInDevelopment(message: string, error?: unknown) {
  if (process.env.NODE_ENV !== 'production' && !warned.has(message)) {
    warned.add(message);
    if (error == null) {
      console.warn(message);
    } else {
      console.warn(message, error);
    }
  }
}

function getGitHubBaseUrl() {
  const sourceCodeRepo = process.env.SOURCE_CODE_REPO;
  const sourceCodeRef = process.env.LIB_VERSION ? `v${process.env.LIB_VERSION}` : undefined;

  if (!sourceCodeRepo || !sourceCodeRef) {
    warnInDevelopment(
      [
        'Base UI: Demo source links cannot be generated because SOURCE_CODE_REPO or LIB_VERSION is missing.',
        'Ensure docs/next.config.mjs injects both values.',
      ].join(' '),
    );
    return null;
  }

  return `${sourceCodeRepo}/tree/${sourceCodeRef}`;
}

export function getGitHubDemoUrl(
  source: string | undefined,
  selectedVariant?: string,
): string | null {
  if (!source) {
    return null;
  }

  try {
    const normalized = decodeURIComponent(source).replace(/\\/g, '/');

    let dirPath = normalized;

    if (!normalized.startsWith('docs/')) {
      const docsIndex = normalized.indexOf('/docs/');

      if (docsIndex === -1) {
        return null;
      }

      dirPath = normalized.slice(docsIndex + 1, normalized.lastIndexOf('/'));
    }

    if (selectedVariant && selectedVariant !== 'Default') {
      dirPath += `/${kebabCase(selectedVariant)}`;
    }

    const githubBase = getGitHubBaseUrl();

    if (githubBase == null) {
      return null;
    }

    return `${githubBase}/${dirPath}`;
  } catch (error) {
    warnInDevelopment('Base UI: Demo source link could not be generated.', error);
    return null;
  }
}
