export interface InstagramPost {
  path: string;
  shape: 'tall' | 'reel';
  caption: string;
  views: number;
}

export interface InstagramData {
  intro: string;
  posts: InstagramPost[];
}
