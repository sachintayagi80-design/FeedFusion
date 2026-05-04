export interface ContentItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  type: 'news' | 'movie' | 'social';
  url: string;
}