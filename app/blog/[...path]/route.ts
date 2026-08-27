import { NextRequest, NextResponse } from "next/server";

const AZURE = "https://vindhyabhavan-blog.azurewebsites.net";
const AZURE_ENCODED = encodeURIComponent(AZURE); // for rewriting redirect_to params
const SITE_ORIGIN = "https://vindhyabhavan.ae";

const SKIP_RES_HEADERS = new Set([
  "transfer-encoding",
  "connection",
  "keep-alive",
  "content-length",
  "content-encoding",
]);

// WordPress core files live at the Azure root, not under /blog/
const WP_CORE_PREFIXES = [
  "/wp-content",
  "/wp-includes",
  "/wp-admin",
  "/wp-login.php",
  "/wp-cron.php",
  "/xmlrpc.php",
  "/wp-json",
];

function getAzureUrl(pathname: string, search: string): string {
  const afterBlog = pathname.slice("/blog".length) || "/";
  const isWpCore = WP_CORE_PREFIXES.some((p) => afterBlog.startsWith(p));
  return isWpCore
    ? `${AZURE}${afterBlog}${search}`
    : `${AZURE}${pathname}${search}`;
}

function azurePathToProxy(azurePath: string): string {
  const isWpCore = WP_CORE_PREFIXES.some((p) => azurePath.startsWith(p));
  // WP core paths need /blog prepended; blog content paths already have /blog
  return `${SITE_ORIGIN}${isWpCore ? "/blog" : ""}${azurePath}`;
}

function rewriteLocation(location: string): string {
  // Rewrite encoded Azure URLs inside query params (e.g. redirect_to=https%3A%2F%2Fazure...)
  let result = location.replaceAll(
    AZURE_ENCODED,
    encodeURIComponent(`${SITE_ORIGIN}/blog`)
  );
  // Rewrite unencoded Azure URL if Location itself points to Azure
  if (result.startsWith(AZURE)) {
    result = azurePathToProxy(result.slice(AZURE.length));
  }
  return result;
}

function buildResponseHeaders(upstream: Response): Headers {
  const out = new Headers();
  upstream.headers.forEach((value, key) => {
    const k = key.toLowerCase();
    if (SKIP_RES_HEADERS.has(k)) return;
    if (k === "set-cookie") {
      // Strip Domain so cookies are scoped to vindhyabhavan.ae, not Azure
      out.append(k, value.replace(/;\s*domain=[^;,]*/gi, ""));
      return;
    }
    if (k === "location") {
      out.set(k, rewriteLocation(value));
      return;
    }
    out.set(key, value);
  });
  return out;
}

async function handle(request: NextRequest): Promise<NextResponse> {
  const { pathname, search } = request.nextUrl;

  // Block WordPress-generated sitemap and robots — these are managed at the domain level
  if (pathname === "/blog/sitemap.xml" || pathname === "/blog/robots.txt") {
    return new NextResponse(null, { status: 404 });
  }

  const azureUrl = getAzureUrl(pathname, search);

  const forwardHeaders: Record<string, string> = {
    accept: "text/html,application/xhtml+xml,*/*;q=0.9",
  };
  const cookie = request.headers.get("cookie");
  if (cookie) forwardHeaders["cookie"] = cookie;
  const contentType = request.headers.get("content-type");
  if (contentType) forwardHeaders["content-type"] = contentType;
  const wpNonce = request.headers.get("x-wp-nonce");
  if (wpNonce) forwardHeaders["x-wp-nonce"] = wpNonce;
  const authorization = request.headers.get("authorization");
  if (authorization) forwardHeaders["authorization"] = authorization;

  let body: ArrayBuffer | undefined;
  if (request.method !== "GET" && request.method !== "HEAD") {
    body = await request.arrayBuffer();
  }

  try {
    const upstream = await fetch(azureUrl, {
      method: request.method,
      headers: forwardHeaders,
      body,
      redirect: "manual",
    });

    const responseHeaders = buildResponseHeaders(upstream);

    // Pass redirects through — browser follows them via our proxy naturally
    if (upstream.status >= 301 && upstream.status <= 308) {
      return new NextResponse(null, {
        status: upstream.status,
        headers: responseHeaders,
      });
    }

    // Buffer body — streaming upstream.body is unreliable in Next.js serverless
    const responseBody = await upstream.arrayBuffer();
    return new NextResponse(responseBody, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch {
    return new NextResponse("Blog temporarily unavailable.", {
      status: 502,
      headers: { "content-type": "text/plain" },
    });
  }
}

export const GET = handle;
export const HEAD = handle;
export const POST = handle;
