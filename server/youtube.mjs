/**
 * Server-side YouTube Data API helper. This file must never be imported by
 * the browser bundle.
 */
export async function fetchLiveStatus({
  apiKey = process.env.YOUTUBE_API_KEY,
  channelId = process.env.YOUTUBE_CHANNEL_ID,
} = {}) {
  if (!apiKey || !channelId) return { configured: false, live: false, reason: 'missing-server-config' };
  const params = new URLSearchParams({ part: 'snippet', channelId, eventType: 'live', type: 'video', maxResults: '1', key: apiKey });
  const response = await fetch(`https://www.googleapis.com/youtube/v3/search?${params}`);
  if (!response.ok) throw new Error(`YouTube API returned ${response.status}`);
  const payload = await response.json();
  const item = payload.items?.[0];
  if (!item) return { configured: true, live: false };
  return { configured: true, live: true, videoId: item.id.videoId, title: item.snippet.title, description: item.snippet.description, publishedAt: item.snippet.publishedAt, thumbnail: item.snippet.thumbnails?.high?.url ?? item.snippet.thumbnails?.default?.url };
}
