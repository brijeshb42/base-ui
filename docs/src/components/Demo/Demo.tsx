'use client';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { Collapsible } from '@base-ui/react/collapsible';
import { ScrollArea } from '@base-ui/react/scroll-area';
import * as Menu from 'docs/src/components/Menu';
import { usePathname } from 'next/navigation';
import { anchorForFile, exportDemo, useDemo } from '@mui/internal-docs-kit';
import type { DemoProps } from '@mui/internal-docs-kit';
import { CopyIcon } from 'docs/src/icons/CopyIcon';
import copy from 'clipboard-copy';
import clsx from 'clsx';
import { CheckIcon } from 'docs/src/icons/CheckIcon';
import { ExternalLinkIcon } from 'docs/src/icons/ExternalLinkIcon';
import { GitHubIcon } from 'docs/src/icons/GitHubIcon';
import { MoreVertIcon } from 'docs/src/icons/MoreVertIcon';
import { getDemoExportOptions } from 'docs/src/utils/demoExportOptions';
import { getGitHubDemoUrl } from 'docs/src/utils/getGitHubDemoUrl';
import { platform } from '@base-ui/utils/platform';
import { useStableCallback } from '@base-ui/utils/useStableCallback';
import { useTimeout } from '@base-ui/utils/useTimeout';
import { ownerWindow } from '@base-ui/utils/owner';
import { useGoogleAnalytics } from 'docs/src/blocks/GoogleAnalyticsProvider';
import { DemoVariantSelector } from './DemoVariantSelector';
import { DemoFileSelector } from './DemoFileSelector';
import { DemoCodeBlock } from './DemoCodeBlock';
import { HighlightedCode } from '../CodeBlock/HighlightedCode';
import { GhostButton } from '../GhostButton';
import { DemoPlayground } from './DemoPlayground';
import './Demo.css';

export function Demo({ className, ...demoProps }: DemoProps) {
  const collapsibleTriggerRef = React.useRef<HTMLSpanElement>(null);
  const [sourceLinkCopied, setSourceLinkCopied] = React.useState(false);
  const sourceLinkCopyResetTimeout = useTimeout();
  const ga = useGoogleAnalytics();
  const pathname = usePathname();
  const demoSlug = demoProps.id;
  const demoId = `${pathname}#${demoSlug}`;
  const demo = useDemo(demoProps);
  const hasLoggedInteraction = React.useRef(false);

  const onPlaygroundInteraction = React.useCallback(() => {
    if (!hasLoggedInteraction.current) {
      hasLoggedInteraction.current = true;
      ga?.trackEvent({
        category: 'demo',
        action: 'interaction',
        label: demoId,
        params: { interaction: demoId, slug: demoSlug || '' },
      });
    }
  }, [ga, demoId, demoSlug]);

  const onCopy = useStableCallback(async () => {
    await demo.copy();
    ga?.trackEvent({
      category: 'demo',
      action: 'copy',
      label: demoId,
      params: { copy: demoId, slug: demoSlug },
    });
  });

  const githubUrl = getGitHubDemoUrl(demoProps.src, demo.variant.name);

  const anchors = demoProps.variants.flatMap(({ name, files }) => [
    anchorForFile(demoSlug, name),
    ...files.map((file) => anchorForFile(demoSlug, name, file.name)),
  ]);

  const onViewSource = useStableCallback(() => {
    ga?.trackEvent({
      category: 'demo',
      action: 'open_github',
      label: demoId,
      params: { github: demoId, slug: demoSlug || '' },
    });
  });

  const onCopySourceLink = useStableCallback(async () => {
    if (!githubUrl) {
      return;
    }
    await copy(githubUrl);
    setSourceLinkCopied(true);

    ga?.trackEvent({
      category: 'demo',
      action: 'copy_source_link',
      label: demoId,
      params: { copy_source_link: demoId, slug: demoSlug || '' },
    });

    sourceLinkCopyResetTimeout.start(2000, () => setSourceLinkCopied(false));
  });

  const onOpenChange = useStableCallback((nextOpen: boolean) => {
    const action = nextOpen ? 'expand' : 'collapse';
    ga?.trackEvent({
      category: 'demo',
      action,
      label: demoId,
      params: { [action]: demoId, slug: demoSlug || '' },
    });

    if (!nextOpen && collapsibleTriggerRef.current != null) {
      const buttonVisualEl = collapsibleTriggerRef.current;
      const rectTopBeforeClose = buttonVisualEl.getBoundingClientRect().top;

      ReactDOM.flushSync(() => demo.setExpanded(nextOpen));

      const rectTopAfterClose = buttonVisualEl.getBoundingClientRect().top;
      const delta = rectTopAfterClose - rectTopBeforeClose;
      // Don't scroll if the collapse button is still in the viewport after closing.
      if (rectTopAfterClose < 0) {
        ownerWindow(buttonVisualEl).scrollBy({
          top: delta,
          behavior: 'instant',
        });
      }
      return;
    }

    demo.setExpanded(nextOpen);
  });

  const onSelectFile = useStableCallback((fileName: string) => {
    ga?.trackEvent({
      category: 'demo',
      action: 'file_select',
      label: demoId,
      params: { file_select: fileName, slug: demoSlug || '' },
    });
    demo.setFile(fileName);
  });

  const [fallbackToCodeSandbox, setFallbackToCodeSandbox] = React.useState(false);
  React.useEffect(() => {
    if (platform.engine.webkit) {
      setFallbackToCodeSandbox(true);
    }
  }, []);

  const openPlayground = useStableCallback(() => {
    const provider = fallbackToCodeSandbox ? 'codesandbox' : 'stackblitz';

    return exportDemo(provider, demo.variant, getDemoExportOptions(demoProps, demo.variant));
  });

  const externalPlaygroundLink = fallbackToCodeSandbox ? (
    <GhostButton aria-label="Open in CodeSandbox" type="button" onClick={openPlayground}>
      CodeSandbox
      <ExternalLinkIcon />
    </GhostButton>
  ) : (
    <GhostButton aria-label="Open in StackBlitz" type="button" onClick={openPlayground}>
      StackBlitz
      <ExternalLinkIcon />
    </GhostButton>
  );

  const toolbarActions = (
    <React.Fragment>
      {demoProps.variants.length > 1 && (
        <DemoVariantSelector
          variants={demoProps.variants}
          selectedVariant={demo.variant.name}
          selectVariant={(variant) => {
            demo.setVariant(variant);
            demo.setExpanded(true);
          }}
        />
      )}
      {externalPlaygroundLink}
      {githubUrl && (
        <Menu.Root>
          <Menu.Trigger
            render={
              <GhostButton layout="icon" aria-label="More actions">
                <MoreVertIcon aria-hidden="true" />
              </GhostButton>
            }
          />
          <Menu.Popup align="end" alignOffset={-5}>
            <Menu.LinkItem href={githubUrl} target="_blank" rel="noopener" onClick={onViewSource}>
              <GitHubIcon aria-hidden="true" />
              View source on GitHub
              <ExternalLinkIcon aria-hidden="true" />
            </Menu.LinkItem>

            <Menu.Item closeOnClick={false} onClick={onCopySourceLink}>
              {sourceLinkCopied ? (
                <CheckIcon aria-hidden="true" />
              ) : (
                <CopyIcon aria-hidden="true" />
              )}
              Copy link to source
              <span className="bui-sr-only" aria-live="polite">
                {sourceLinkCopied && 'Link copied!'}
              </span>
            </Menu.Item>
          </Menu.Popup>
        </Menu.Root>
      )}
    </React.Fragment>
  );

  return (
    <div className={clsx('DemoRoot', className)}>
      {anchors.map((slug) => (
        <span key={slug} id={slug} className="bui-scroll-mt-4" />
      ))}
      <div onPointerDown={onPlaygroundInteraction} onKeyDownCapture={onPlaygroundInteraction}>
        <DemoPlayground component={demo.variant.live} variant={demo.variant.name} />
      </div>
      <Collapsible.Root
        className="DemoCollapsibleRoot"
        open={demo.expanded}
        onOpenChange={onOpenChange}
      >
        <figure aria-label="Component demo code">
          <div className="DemoToolbar">
            {/* One ScrollArea drives the edge-fade indicators at every viewport.
                Below --sm the actions sit inside it (they scroll with the tabs);
                at --sm+ the in-scroll copy is hidden and the sticky copy outside
                takes over. Both copies stay mounted so state survives a resize. */}
            <ScrollArea.Root className="DemoToolbarScrollAreaRoot">
              <ScrollArea.Viewport className="DemoToolbarViewport">
                <DemoFileSelector
                  files={demo.variant.files.map(({ name }) => ({
                    name,
                    slug: anchorForFile(demoSlug, demo.variant.name, name),
                  }))}
                  selectedFileName={demo.file.name}
                  selectFileName={onSelectFile}
                  onTabChange={() => demo.setExpanded(true)}
                />
                <div className="DemoToolbarActions DemoToolbarActionsMobile">{toolbarActions}</div>
              </ScrollArea.Viewport>
            </ScrollArea.Root>

            <div className="DemoToolbarActions DemoToolbarActionsDesktop">{toolbarActions}</div>
          </div>

          <DemoCodeBlock
            selectedFile={
              <pre>
                <HighlightedCode {...demo.file} />
              </pre>
            }
            selectedFileLines={demo.lineCount}
            collapsibleOpen={demo.expanded}
            collapsibleTriggerRef={collapsibleTriggerRef}
            copyButton={
              <GhostButton
                layout="icon"
                aria-label="Copy code"
                onClick={onCopy}
                className="DemoCodeBlockCopyButton"
              >
                {demo.copied ? <CheckIcon /> : <CopyIcon />}
              </GhostButton>
            }
          />
        </figure>
      </Collapsible.Root>
    </div>
  );
}
