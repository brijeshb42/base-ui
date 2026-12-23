'use client';
import * as React from 'react';
import { usePathname } from 'next/navigation';
import { usePreference } from '@mui/internal-docs-kit';
import { GoogleAnalyticsProvider } from 'docs/src/blocks/GoogleAnalyticsProvider';
import { demoVariantNames } from 'docs/src/utils/demoVariants.mjs';
import { GoogleTagManager } from '../blocks/GoogleTagManager';

const PRODUCTION_GA =
  process.env.DEPLOY_ENV === 'production' || process.env.DEPLOY_ENV === 'staging';
const GOOGLE_ANALYTICS_ID_V4 = PRODUCTION_GA ? 'G-FE5XQBD0BH' : 'G-LSE9X5R2CN';

export function GoogleAnalytics({ children }: { children?: React.ReactNode }) {
  const currentRoute = usePathname();
  const [stylingVariant] = usePreference(demoVariantNames);

  return (
    <React.Fragment>
      <GoogleTagManager id={GOOGLE_ANALYTICS_ID_V4} />
      <GoogleAnalyticsProvider
        id={GOOGLE_ANALYTICS_ID_V4}
        productId="base-ui"
        productCategoryId="core"
        currentRoute={currentRoute}
        codeLanguage="ts"
        codeStylingVariant={stylingVariant}
        userLanguage="en"
      >
        {children}
      </GoogleAnalyticsProvider>
    </React.Fragment>
  );
}
