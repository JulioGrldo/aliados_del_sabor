export type Screen = 'welcome' | 'dashboard' | 'tasks' | 'explorer' | 'detail';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'pending';
  time?: string;
  priority?: 'high' | 'medium' | 'low';
  progress?: number;
}

export interface Partner {
  id: string;
  name: string;
  description: string;
  rating: number;
  reviews: number;
  score: string;
  image: string;
  category: string;
  priceRange: string;
  certified: boolean;
  metrics: {
    speed: number;
    friendliness: number;
    vibe: number;
  };
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  date: string;
  rating: number;
  comment: string;
}
