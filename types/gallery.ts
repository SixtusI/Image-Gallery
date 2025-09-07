export interface ImageData {
  id: string;
  url: string;
  title: string;
  photographer: string;
  description: string;
  category: 'Nature' | 'Architecture' | 'People' | 'Abstract';
  likes: number;
  views: number;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  count: number;
}