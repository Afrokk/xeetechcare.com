import type { Video } from '@/types/video';

const CHANNEL_ID = 'UCTqMx8l2TtdZ7_1A40qrFiQ';
const COUNT = 5;

async function fromApi(key: string, playlistId: string): Promise<Video[]> {
  const data = await $fetch<{
    items: { snippet: { title: string; resourceId: { videoId: string } } }[];
  }>('https://www.googleapis.com/youtube/v3/playlistItems', {
    query: { part: 'snippet', maxResults: COUNT, playlistId, key },
  });
  return data.items.map(({ snippet }) => ({
    id: snippet.resourceId.videoId,
    title: snippet.title,
  }));
}

async function fromFeed(): Promise<Video[]> {
  const xml = await $fetch<string>('https://www.youtube.com/feeds/videos.xml', {
    query: { channel_id: CHANNEL_ID },
    responseType: 'text',
  });
  const pick = (entry: string, tag: string) =>
    entry.match(new RegExp(`<${tag}>([^<]*)</${tag}>`))?.[1] ?? '';
  const decode = (text: string) =>
    text
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, '&');

  return xml
    .split('<entry>')
    .slice(1, COUNT + 1)
    .map((entry) => ({
      id: pick(entry, 'yt:videoId'),
      title: decode(pick(entry, 'title')),
    }));
}

export default defineEventHandler(async (event) => {
  const { YOUTUBE_API_KEY: key, PLAYLIST_ID: playlist } = process.env;
  let videos: Video[] = [];

  if (key && playlist) {
    videos = await fromApi(key, playlist).catch(() => []);
  }
  if (!videos.length) {
    videos = await fromFeed().catch(() => []);
  }
  if (!videos.length) {
    throw createError({ statusCode: 502, statusMessage: 'Could not load videos' });
  }

  setHeader(event, 'Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400');
  return videos;
});
