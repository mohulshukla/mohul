// Same-origin proxy to the private Supabase Storage bucket that holds the mosaic
// tile photos (thumbnails + originals). The baked mosaic's JSON references tiles
// as /api/mosaic/knicks-mosaic/… ; this route authenticates with the server-only
// SUPABASE_SECRET_KEY and streams the object back. Trimmed from the source
// project: only the public `knicks-mosaic` bucket is allowed and there is no
// password gating.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_BUCKET = "knicks-mosaic";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");

const PASSTHROUGH_HEADERS = [
  "accept-ranges",
  "content-length",
  "content-range",
  "content-type",
  "etag",
  "last-modified",
];

function supabaseAdminKey(): string | undefined {
  return (
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

// Allow our own same-origin/same-site loads plus direct user-initiated
// navigations; reject only clear cross-site requests so the proxy can't be used
// to hotlink the photos from another site.
function isSameOriginRequest(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite) return fetchSite !== "cross-site";

  const referer = request.headers.get("referer");
  if (!referer) return true;
  try {
    return new URL(referer).host === request.headers.get("host");
  } catch {
    return false;
  }
}

function encodeStoragePath(path: string): string {
  return path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path?: string[] }> }
) {
  if (!isSameOriginRequest(request)) {
    return new Response("Forbidden", { status: 403 });
  }

  if (!SUPABASE_URL) {
    return new Response("NEXT_PUBLIC_SUPABASE_URL is not configured.", {
      status: 500,
    });
  }

  const key = supabaseAdminKey();
  if (!key) {
    return new Response("SUPABASE_SECRET_KEY is not configured.", {
      status: 500,
    });
  }

  const { path } = await params;
  if (!path?.length || path.some((segment) => !segment || segment === "..")) {
    return new Response("Not found", { status: 404 });
  }

  const [bucket, ...objectPath] = path;
  if (bucket !== ALLOWED_BUCKET || objectPath.length === 0) {
    return new Response("Not found", { status: 404 });
  }

  const objectUrl = new URL(
    `/storage/v1/object/${bucket}/${encodeStoragePath(objectPath.join("/"))}`,
    SUPABASE_URL
  );
  const headers = new Headers({
    apikey: key,
    authorization: `Bearer ${key}`,
  });
  const range = request.headers.get("range");
  if (range) headers.set("range", range);

  const storageResponse = await fetch(objectUrl, { headers });
  if (!storageResponse.ok) {
    return new Response(storageResponse.statusText || "Not found", {
      status: storageResponse.status,
    });
  }

  const responseHeaders = new Headers();
  for (const header of PASSTHROUGH_HEADERS) {
    const value = storageResponse.headers.get(header);
    if (value) responseHeaders.set(header, value);
  }
  // Thumbnails/originals are content-addressed, so cache them hard: a mosaic
  // zoom places many tiles and should not re-pay the Supabase round-trip.
  const immutable = objectPath[0] === "thumbs" || objectPath[0] === "originals";
  if (immutable) {
    responseHeaders.set(
      "cache-control",
      "public, s-maxage=31536000, max-age=31536000, immutable"
    );
  } else {
    const upstream = storageResponse.headers.get("cache-control");
    if (upstream) responseHeaders.set("cache-control", upstream);
  }

  return new Response(storageResponse.body, {
    status: storageResponse.status,
    headers: responseHeaders,
  });
}
