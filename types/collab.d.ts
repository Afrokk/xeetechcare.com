export interface Collab {
  name: string;
  videoId: string;
  videoTitle: string;
  published: string;
  views: string;
  type: string;
  description: string;
  subDescription?: string;
}

export interface CollabsData {
  collabs: Collab[];
}
