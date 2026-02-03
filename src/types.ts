export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  timestamp: Date;
  likes: number;
}

export interface Post {
  id: string;
  user: User;
  content: string;
  images?: string[];
  timestamp: Date;
  likes: number;
  comments: Comment[];
  isLiked: boolean;
  shares: number;
}
