import clsx from 'clsx';
import * as React from 'react';
import { PLATFORM_LINKS } from '../utils/typeLinks';

export function Code(props: React.ComponentProps<'code'>) {
  return <code {...props} className={clsx('Code', props.className)} />;
}

const HTML_TAG = /^<\/?[a-z][\w-]*>$/;
const JSX_COMPONENT = /^<([\w$.]+)(?=[\s>])/;

interface InlineCodeProps extends React.ComponentProps<'code'> {
  links?: Record<string, string>;
}

function renderContent(source: string, links: Record<string, string>) {
  if (HTML_TAG.test(source)) {
    return <span className="dk-tag">{source}</span>;
  }

  const platformHref = PLATFORM_LINKS.get(source);

  if (platformHref) {
    return <a href={platformHref}>{source}</a>;
  }

  const component = JSX_COMPONENT.exec(source)?.[1];

  if (!component || !Object.hasOwn(links, component)) {
    return source;
  }

  return (
    <React.Fragment>
      {'<'}
      <a href={links[component]}>{component}</a>
      {source.slice(component.length + 1)}
    </React.Fragment>
  );
}

const NO_LINKS = {};

export function InlineCode({ children, className, links = NO_LINKS, ...props }: InlineCodeProps) {
  return (
    <Code data-inline="" {...props} className={clsx('MdCode', className)}>
      {typeof children === 'string' ? renderContent(children, links) : children}
    </Code>
  );
}
