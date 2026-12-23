'use client';
import * as React from 'react';
import * as MobileNav from './MobileNav';
import { GitHubIcon } from '../icons/GitHubIcon';
import { NpmIcon } from '../icons/NpmIcon';
import { getDisplayTitle } from '../utils/getDisplayTitle';
import { visibleNavigation } from '../utils/visibleNavigation';

export function MobileNavContent() {
  return (
    <React.Fragment>
      {visibleNavigation.map(({ name, pages }) => (
        <MobileNav.Section key={name}>
          <MobileNav.Heading>{name}</MobileNav.Heading>
          <MobileNav.List>
            {pages.map(({ title, url, badge, external }) => (
              <MobileNav.Item key={url} href={url} external={external}>
                <span className="MobileNavLinkText">{getDisplayTitle(title)}</span>
                {badge && <MobileNav.Badge>{badge}</MobileNav.Badge>}
              </MobileNav.Item>
            ))}
          </MobileNav.List>
        </MobileNav.Section>
      ))}
      <MobileNav.Section>
        <MobileNav.Heading>Resources</MobileNav.Heading>
        <MobileNav.List>
          <MobileNav.Item href="https://www.npmjs.com/package/@base-ui/react">
            <NpmIcon />
            <span className="MobileNavResourceRow">
              <span className="MobileNavLinkText">npm package</span>
              <span className="MobileNavVersion">{process.env.LIB_VERSION}</span>
            </span>
          </MobileNav.Item>
          <MobileNav.Item href="https://github.com/mui/base-ui">
            <GitHubIcon />
            <span className="MobileNavLinkText">GitHub</span>
          </MobileNav.Item>
        </MobileNav.List>
      </MobileNav.Section>
    </React.Fragment>
  );
}
