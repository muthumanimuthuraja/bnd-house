# YouTube Live integration

The public site links viewers to `https://youtube.com/@blinknextdoor` and keeps a local reminder. The server helper in `server/youtube.mjs` is ready for a Hostinger Node.js endpoint.

Set these variables in Hostinger’s server environment. Never commit them or put them in client-side `VITE_` variables.

```text
YOUTUBE_API_KEY=your-server-side-key
YOUTUBE_CHANNEL_ID=your-channel-id
```

Enable YouTube Data API v3 for the key. Cache responses for 30–60 seconds to reduce quota usage. Return only public live state, title, video ID, publish time and thumbnail. Use an active `videoId` to render the YouTube embed after the server confirms the stream is live. Keep API keys and notification provider credentials server-side.
