// Workers Static Assets can return a complete file to a single-range request.
// Only the small, versioned MP4s used in our public walkthroughs take this path.
export async function serveRecording(
  request: Request,
  response: Response
): Promise<Response> {
  if (
    response.status !== 200 ||
    !response.headers.get("content-type")?.startsWith("video/mp4") ||
    response.headers.has("content-encoding")
  )
    return response;

  const headers = new Headers(response.headers);
  headers.set("accept-ranges", "bytes");
  const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get("range") ?? "");
  const condition = request.headers.get("if-range");
  const matches =
    !condition ||
    (condition.startsWith('"') && condition === headers.get("etag")) ||
    condition === headers.get("last-modified");

  // Serve the full resource for multipart, malformed or stale If-Range requests.
  if (
    request.method !== "GET" ||
    !range ||
    (!range[1] && !range[2]) ||
    !matches
  ) {
    return new Response(response.body, { headers });
  }

  const bytes = await response.arrayBuffer();
  const size = bytes.byteLength;
  const start = range[1]
    ? Number(range[1])
    : Math.max(0, size - Number(range[2]));
  const end =
    range[1] && range[2] ? Math.min(size - 1, Number(range[2])) : size - 1;
  if (start > end || start >= size) {
    headers.set("content-range", `bytes */${size}`);
    headers.set("content-length", "0");
    return new Response(null, { status: 416, headers });
  }
  headers.set("content-range", `bytes ${start}-${end}/${size}`);
  headers.set("content-length", String(end + 1 - start));
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}
