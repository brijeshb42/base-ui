import type { DemoProps, DemoVariant } from '@mui/internal-docs-kit';

const demoCss = `:root {
  color-scheme: light dark;
}

body {
  font-family: system-ui;
  margin: 0;

  /* iOS 26+ Safari: https://base-ui.com/react/overview/quick-start#ios-26-safari */
  position: relative;
}

#root {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 3rem;
  isolation: isolate;
}
`;

// Tailwind CSS Setup
const tailwindSetup = `
<!-- Check out the Tailwind CSS' installation guide for setting it up: https://tailwindcss.com/docs/installation/framework-guides -->
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>`;

const tailwindNote = `

<!-- Inject classes used so that Tailwind loaded from the CDN can pre-render them. -->
<!-- This is for the CodeSandbox example only. You don't need this in your app. -->
`;

function escapeHtmlAttribute(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

const COMMIT_REF = process.env.PULL_REQUEST_ID ? process.env.COMMIT_REF : undefined;
const SOURCE_CODE_REPO = process.env.SOURCE_CODE_REPO;

export function resolveDependencies(packageName: string): Record<string, string> {
  switch (packageName) {
    case '@base-ui/react':
    case '@base-ui/utils': {
      const version =
        COMMIT_REF === undefined || SOURCE_CODE_REPO !== 'https://github.com/mui/base-ui'
          ? 'latest' // #npm-tag-reference
          : `https://pkg.pr.new/mui/base-ui/${packageName}@${COMMIT_REF}`;
      return { [packageName]: version };
    }

    default:
      return {
        [packageName]: 'latest',
      };
  }
}

export function getDemoExportOptions({ name }: Pick<DemoProps, 'name'>, variant: DemoVariant) {
  const head = ['<link rel="stylesheet" href="demo.css" />'];

  if (variant.name === 'Tailwind') {
    head.push(tailwindSetup);

    const value = variant.metadata?.classNames;
    const classNames = Array.isArray(value) ? value.filter((name) => typeof name === 'string') : [];

    if (classNames.length > 0) {
      const classes = escapeHtmlAttribute(classNames.join(' '));
      head.push(tailwindNote, `<meta name="custom" class="${classes}" />`);
    }
  }

  return {
    title: name ? `${name} - Base UI Example` : 'Base UI Example',
    head: head.join('\n'),
    globals: { 'demo.css': demoCss },
    dependencies: Object.assign({}, ...variant.dependencies.map(resolveDependencies)),
    tsconfig: {
      allowJs: true,
      esModuleInterop: true,
      allowSyntheticDefaultImports: true,
      forceConsistentCasingInFileNames: true,
    },
  };
}
