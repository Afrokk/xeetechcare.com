// The numbers here are used across the whole site.
export const site = {
  name: 'XEETECHCARE',
  url: 'https://www.xeetechcare.com',
  email: 'xeetechcare@delkatalents.com',
  description:
    'XEETECHCARE is a tech YouTube channel covering smartphones, TVs, robot vacuums, smart glasses and other gadgets, with news, reviews and head-to-head comparisons.',
  founded: '2013-06-18',
};

export const stats = {
  youtubeSubscribers: 1_790_000,
  youtubeViews: 829_000_000,
  instagramFollowers: 130_000,
  instagramMonthlyViews: 4_000_000,
  twitterFollowers: 67_000,
  tiktokFollowers: 30_000,
  tiktokLikes: 3_200_000,
};

export const socials = [
  {
    name: 'YouTube',
    icon: 'youtube',
    url: 'https://www.youtube.com/xeetechcare',
    count: stats.youtubeSubscribers,
    unit: 'subscribers',
  },
  {
    name: 'Instagram',
    icon: 'instagram',
    url: 'https://www.instagram.com/xeetechcare',
    count: stats.instagramFollowers,
    unit: 'followers',
  },
  {
    name: 'Twitter',
    icon: 'twitter',
    url: 'https://twitter.com/xeetechcare',
    count: stats.twitterFollowers,
    unit: 'followers',
  },
  {
    name: 'TikTok',
    icon: 'tiktok',
    url: 'https://www.tiktok.com/@xeetechcare0',
    count: stats.tiktokFollowers,
    unit: 'followers',
  },
] as const;
