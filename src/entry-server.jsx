import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App';
import { collected, resetCollected } from './lib/headCollector';

// Renders one route to an HTML string (waiting for lazy pages) and returns
// the head data PageMeta/SchemaMarkup reported while rendering.
//
// progressiveChunkSize: Infinity stops React from "outlining" the routed
// page: without it, React writes <main> empty and puts the whole page body
// in a <div hidden> after the footer, moved into place by an inline script,
// so crawlers that don't run JS see the H1 and copy hidden and out of order.
export async function render(url) {
  resetCollected();
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  );
  const html = await new Response(prelude).text();
  return { html, meta: collected.meta, schemas: [...collected.schemas] };
}
