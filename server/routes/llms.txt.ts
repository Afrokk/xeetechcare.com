import { serverQueryContent } from '#content/server';
import type { CollabsData } from '@/types/collab';
import { compact, stripTags } from '~/utils/format';
import { site, socials, stats } from '~/utils/site';

export default defineEventHandler(async (event) => {
  const { collabs } = (await serverQueryContent(
    event,
    '/past-collabs',
  ).findOne()) as unknown as CollabsData;

  const accounts = socials
    .map(({ name, url, count, unit }) => `- [${name}](${url}): ${compact(count)}+ ${unit}`)
    .join('\n');

  const work = collabs
    .map(
      (collab) =>
        `- [${collab.name}, ${collab.published.slice(0, 4)}](https://www.youtube.com/watch?v=${collab.videoId}): ${collab.type}, ${collab.views} views. ${stripTags(collab.description)}`,
    )
    .join('\n');

  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8');
  return `# ${site.name}

> ${site.description} The channel has ${compact(stats.youtubeSubscribers)} subscribers and more than ${compact(stats.youtubeViews)} total views.

- On YouTube since: ${site.founded.slice(0, 4)}
- Topics: smartphones, foldables, phone comparisons, TVs, robot vacuums, smart glasses, smart home gadgets, unboxings, tech news
- Brand partnerships and business enquiries: ${site.email}

## Pages

- [Home](${site.url}/): latest videos and social posts
- [Work with us](${site.url}/work): audience numbers and past brand collaborations
- [Team](${site.url}/team): the people behind the channel

## Accounts

${accounts}

## Past collaborations

${work}
`;
});
