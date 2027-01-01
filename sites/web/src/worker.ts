import { handle } from "@astrojs/cloudflare/handler";
import {
  markdownPathForPagePath,
  pagePathForMarkdownPath,
} from "@canmyagentuse/catalog";
import {
  applySecurityHeaders,
  publicMachineOptionsResponse,
  redirectCanonicalHost,
} from "./lib/security";
import { serveRecording } from "./lib/media";
import { handleRepresentations } from "./lib/representations";
import { isRuntimeCatalogDocument } from "./lib/request-routing";

export interface CatalogWorkerEnv {
  ASSETS: Fetcher;
  CORRECTIONS_DB?: D1Database;
  CORRECTIONS_HASH_SALT?: string;
  CORRECTIONS_ADMIN_TOKEN?: string;
  PUBLIC_SITE_URL?: string;
  CF_VERSION_METADATA?: {
    id: string;
    tag: string;
    timestamp: string;
  };
}

declare global {
  interface Env extends CatalogWorkerEnv {}
}

export default {
  async fetch(request, env, ctx) {
    const redirect = redirectCanonicalHost(request);
    if (redirect) return redirect;
    const options = publicMachineOptionsResponse(request);
    if (options) return applySecurityHeaders(request, options);
    const response = await handleRepresentations(request, (upstreamRequest) => {
      const pathname = new URL(upstreamRequest.url).pathname;
      if (
        (upstreamRequest.method === "GET" ||
          upstreamRequest.method === "HEAD") &&
        /^\/research\/[\w-]+\.mp4$/.test(pathname)
      ) {
        return env.ASSETS.fetch(upstreamRequest).then((asset) =>
          serveRecording(upstreamRequest, asset)
        );
      }
      const isDocumentAsset = Boolean(
        markdownPathForPagePath(pathname) || pagePathForMarkdownPath(pathname)
      );
      if (isDocumentAsset && !isRuntimeCatalogDocument(pathname)) {
        return env.ASSETS.fetch(upstreamRequest);
      }
      return handle(upstreamRequest, env, ctx);
    });
    return applySecurityHeaders(request, response);
  },
} satisfies ExportedHandler<CatalogWorkerEnv>;
