import { describe, expect, it } from "vitest";
import { serveRecording } from "./media";

describe("recording playback", () => {
  const data = new Uint8Array([0, 1, 2, 3, 4, 5]);
  const video = (options?: ResponseInit) =>
    new Response(
      data,
      options ?? { headers: { "content-type": "video/mp4", etag: '"build"' } }
    );
  const request = (range?: string, extra: Record<string, string> = {}) =>
    new Request("https://canmyagentuse.com/research/guide.mp4", {
      headers: { ...(range ? { range } : {}), ...extra },
    });

  it.each([
    ["bytes=0-1", 0, 1],
    ["bytes=2-4", 2, 4],
    ["bytes=3-", 3, 5],
    ["bytes=-2", 4, 5],
    ["bytes=-70", 0, 5],
    ["bytes=1-50", 1, 5],
  ] as const)(
    "returns an inclusive slice for %s",
    async (range, start, end) => {
      const r = await serveRecording(
        request(range, { "if-range": '"build"' }),
        video()
      );
      expect(r.status).toBe(206);
      expect(r.headers.get("accept-ranges")).toBe("bytes");
      expect(r.headers.get("content-range")).toBe(`bytes ${start}-${end}/6`);
      expect(r.headers.get("content-length")).toBe(String(end + 1 - start));
      expect(r.headers.get("etag")).toBe('"build"');
      expect(new Uint8Array(await r.arrayBuffer())).toEqual(
        data.slice(start, end + 1)
      );
    }
  );

  it("preserves complete or conditional responses", async () => {
    for (const req of [
      request(),
      request("bytes=1-2,4-5"),
      request("bytes=1-", { "if-range": '"old"' }),
      request("bytes=1-", { "if-range": 'W/"build"' }),
      request("nonsense"),
    ]) {
      const r = await serveRecording(req, video());
      expect(r.status).toBe(200);
      expect(r.headers.get("accept-ranges")).toBe("bytes");
      expect(new Uint8Array(await r.arrayBuffer())).toEqual(data);
    }
    const cached = new Response(null, { status: 304 });
    expect(await serveRecording(request(), cached)).toBe(cached);
    const missing = new Response("missing", { status: 404 });
    expect(await serveRecording(request("bytes=2-"), missing)).toBe(missing);
  });

  it.each([
    "bytes=6-",
    "bytes=-0",
    "bytes=5-4",
    "bytes=4444444444444444444444-",
  ])(
    "does not return another segment when %s cannot be satisfied",
    async (range) => {
      const r = await serveRecording(request(range), video());
      expect(r.status).toBe(416);
      expect(r.headers.get("content-range")).toBe("bytes */6");
      expect(await r.text()).toBe("");
    }
  );
});
