import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { GooeyToaster } from 'goey-toast';
import { ClientOnly } from './components/ClientOnly';

/** Browser-only widgets. The first paint (and prerender) is empty so hydration matches. */
export const ClientExtras = () => (
  <ClientOnly>
    <GooeyToaster position="bottom-right" />
    <Analytics />
    <SpeedInsights />
  </ClientOnly>
);
