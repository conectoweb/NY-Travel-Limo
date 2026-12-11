import assert from "node:assert/strict";
import { after, test } from "node:test";
import { GET } from "./route.ts";

const originalFetch = globalThis.fetch;
const originalKey = process.env.GOOGLE_PLACES_API_KEY;
const originalPlaceId = process.env.GOOGLE_PLACE_ID;

after(() => {
  globalThis.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.GOOGLE_PLACES_API_KEY;
  else process.env.GOOGLE_PLACES_API_KEY = originalKey;
  if (originalPlaceId === undefined) delete process.env.GOOGLE_PLACE_ID;
  else process.env.GOOGLE_PLACE_ID = originalPlaceId;
});

function request(ip) {
  return new Request("http://localhost/api/google-reviews", { headers: { "x-real-ip": ip } });
}

test("missing configuration returns a non-cacheable 503 without calling Google", async () => {
  delete process.env.GOOGLE_PLACES_API_KEY;
  delete process.env.GOOGLE_PLACE_ID;
  globalThis.fetch = () => { throw new Error("Google must not be called"); };
  const response = await GET(request("missing-config"));
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { message: "Google reviews are temporarily unavailable." });
});

test("requests fresh Google data and returns at most three complete reviews", async () => {
  process.env.GOOGLE_PLACES_API_KEY = "test-key";
  process.env.GOOGLE_PLACE_ID = "place/id";
  let calls = 0;
  const review = {
    authorAttribution: {
      displayName: "Reviewer",
      uri: "https://maps.google.com/profile",
      photoUri: "https://lh3.googleusercontent.com/photo",
    },
    text: { text: "Excellent service" },
    rating: 5,
    relativePublishTimeDescription: "a week ago",
  };
  globalThis.fetch = async (url, options) => {
    calls += 1;
    assert.equal(url, "https://places.googleapis.com/v1/places/place%2Fid");
    assert.equal(options.cache, "no-store");
    assert.equal(options.headers["X-Goog-Api-Key"], "test-key");
    assert.equal(options.headers["X-Goog-FieldMask"], "displayName,rating,userRatingCount,reviews,googleMapsUri");
    return Response.json({
      rating: 4.9,
      userRatingCount: 123,
      googleMapsUri: "https://maps.google.com/place",
      reviews: [{ rating: 5 }, review, review, review, review],
    });
  };

  for (let i = 0; i < 2; i++) {
    const response = await GET(request("success"));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    const data = await response.json();
    assert.equal(data.rating, 4.9);
    assert.equal(data.userRatingCount, 123);
    assert.equal(data.googleMapsUri, "https://maps.google.com/place");
    assert.equal(data.reviews.length, 3);
    assert.deepEqual(data.reviews[0], {
      authorName: "Reviewer",
      authorProfileUrl: "https://maps.google.com/profile",
      authorPhotoUrl: "https://lh3.googleusercontent.com/photo",
      text: "Excellent service",
      stars: 5,
      relativePublishDate: "a week ago",
    });
  }
  assert.equal(calls, 2);
});

test("upstream failures return a safe non-cacheable response", async () => {
  globalThis.fetch = async () => new Response(null, { status: 403 });
  const response = await GET(request("upstream-error"));
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { message: "Google reviews are temporarily unavailable." });
});

test("limits requests per IP without caching review data", async () => {
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return Response.json({ rating: 5, userRatingCount: 1, googleMapsUri: "https://maps.google.com/place" });
  };
  for (let i = 0; i < 30; i++) {
    assert.equal((await GET(request("limited-client"))).status, 200);
  }
  const response = await GET(request("limited-client"));
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.ok(Number(response.headers.get("retry-after")) > 0);
  assert.equal(calls, 30);
  assert.equal((await GET(request("other-client"))).status, 200);
});
